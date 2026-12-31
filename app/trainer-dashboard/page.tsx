'use client';

import { useCallback, useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import PartnerBetalingen from '@/app/components/PartnerBetalingen';
import { HULP_EMAIL } from '@/lib/admin';
import { vormLabel } from '@/lib/trainer-aanvragen';
import { euroCent, type MijnVoorstel } from '@/lib/voorstellen';

// Het dashboard van de trainer, nieuwe werkwijze ("klein beginnen"):
// Dirk stelt de trainer voor bij een aanvraag -> de klant kiest -> de trainer neemt de
// kennismaking aan en betaalt -> pas dan ziet de trainer naam en contactgegevens.
// Dat laatste regelt de database (functie mijn_voorstellen), niet deze pagina.

type Review = { id: string; rating: number; tekst: string | null };
type Profiel = { intro: string; kennismaking_prijs: string; website: string };

const card: CSSProperties = { borderRadius: 24, border: '2px solid #F3E4C8', background: '#FFFFFF', padding: 20 };
const kopje: CSSProperties = { fontWeight: 800, fontSize: 15, textTransform: 'uppercase', letterSpacing: '0.04em', color: '#6F5A48', margin: '0 0 12px' };
const hulptekst: CSSProperties = { color: '#6F5A48', fontSize: 16, lineHeight: 1.55, margin: 0 };
const knop: CSSProperties = {
  fontFamily: 'inherit', fontWeight: 700, fontSize: 17, minHeight: 52, padding: '0 24px', borderRadius: 999,
  border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg,#FFBE0A,#FF8601)', color: '#3A1E00',
};
const knopLicht: CSSProperties = { ...knop, background: '#FFFFFF', color: '#B34500', border: '2px solid #FF8601' };
const veld: CSSProperties = {
  fontFamily: 'inherit', marginTop: 6, padding: '12px 14px', minHeight: 52, borderRadius: 14, border: '2px solid #E9D5B0',
  fontSize: 17, width: '100%', boxSizing: 'border-box', background: '#FFFFFF', color: '#2B1B0E',
};
const label: CSSProperties = { display: 'block', fontWeight: 700, fontSize: 16, marginTop: 16 };

export default function TrainerDashboard() {
  const router = useRouter();
  const [toegestaan, setToegestaan] = useState<boolean | null>(null);
  const [eigenNaam, setEigenNaam] = useState('');
  const [trainerIds, setTrainerIds] = useState<string[]>([]);
  const [voorstellen, setVoorstellen] = useState<MijnVoorstel[]>([]);
  const [voorstellenKlaar, setVoorstellenKlaar] = useState(true);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [profiel, setProfiel] = useState<Profiel | null>(null);
  const [profielMelding, setProfielMelding] = useState('');
  const [laden, setLaden] = useState(true);
  const [bezig, setBezig] = useState<string | null>(null);
  const [fout, setFout] = useState('');
  const [versie, setVersie] = useState(0);
  // Terug van het betalen? Dan halen we de voorstellen straks nog een keer op.
  const [terugVanBetalen] = useState(() => typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('betaling'));

  const laadVoorstellen = useCallback(async () => {
    const { data, error } = await supabase.rpc('mijn_voorstellen');
    if (error) {
      setVoorstellenKlaar(false);
      return;
    }
    setVoorstellenKlaar(true);
    setVoorstellen((data as MijnVoorstel[]) || []);
  }, []);

  useEffect(() => {
    const laad = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push('/login');
        return;
      }
      const { data: profielData } = await supabase.from('profiles').select('rol').eq('id', user.id).single();
      if (profielData?.rol !== 'trainer') {
        router.push('/dashboard');
        return;
      }
      setToegestaan(true);

      const { data: eigenTrainers } = await supabase.from('trainers').select('id, naam').eq('user_id', user.id);
      const ids = (eigenTrainers || []).map((t) => t.id);
      setTrainerIds(ids);
      setEigenNaam(eigenTrainers?.[0]?.naam || '');

      if (ids.length > 0) {
        const { data: p, error: pFout } = await supabase
          .from('trainers')
          .select('intro, kennismaking_prijs, website')
          .eq('id', ids[0])
          .maybeSingle();
        if (!pFout && p) {
          setProfiel({ intro: p.intro || '', kennismaking_prijs: p.kennismaking_prijs || '', website: p.website || '' });
        }
        const { data: reviewsData } = await supabase.from('reviews').select('id, rating, tekst').in('trainer_id', ids);
        setReviews(reviewsData || []);
      }
      await laadVoorstellen();
      setLaden(false);
    };
    laad();
  }, [router, laadVoorstellen]);

  useEffect(() => {
    if (!terugVanBetalen) return;
    const t = setTimeout(laadVoorstellen, 3500);
    return () => clearTimeout(t);
  }, [terugVanBetalen, laadVoorstellen]);

  async function doe(id: string, functie: string, extra: Record<string, unknown> = {}, bevestig?: string) {
    if (bevestig && !window.confirm(bevestig)) return;
    setBezig(id);
    setFout('');
    const { error } = await supabase.rpc(functie, { p_voorstel: id, ...extra });
    setBezig(null);
    if (error) {
      setFout('Dat lukte niet. Probeer het nog eens, of mail ons.');
      return;
    }
    await laadVoorstellen();
    setVersie((v) => v + 1);
  }

  async function bewaarProfiel() {
    if (!profiel || trainerIds.length === 0) return;
    setProfielMelding('');
    const { error } = await supabase.rpc('werk_mijn_profiel', {
      p_trainer: trainerIds[0],
      p_intro: profiel.intro.slice(0, 800),
      p_kennismaking_prijs: profiel.kennismaking_prijs.slice(0, 200),
      p_website: profiel.website.slice(0, 200),
    });
    setProfielMelding(error ? 'Opslaan lukte niet. Probeer het nog eens.' : 'Opgeslagen.');
  }

  if (toegestaan === null || laden) return <p style={{ padding: 24 }}>Laden...</p>;
  if (!toegestaan) return null;

  const nieuw = voorstellen.filter((v) => v.status === 'gekozen');
  const teBetalen = voorstellen.filter((v) => v.status === 'aangenomen' && !v.contact_vrij);
  const klanten = voorstellen.filter((v) => v.contact_vrij);
  const wachtend = voorstellen.filter((v) => v.status === 'voorgesteld');
  const gemiddelde = reviews.length
    ? (reviews.reduce((som, r) => som + r.rating, 0) / reviews.length).toFixed(1).replace('.', ',')
    : null;

  return (
    <div style={{ maxWidth: 560, margin: '0 auto', padding: '24px 20px 60px' }}>
      <h1 style={{ fontSize: 26, margin: '0 0 6px' }}>Mijn dashboard</h1>
      <p style={{ color: '#6F5A48', margin: '0 0 24px' }}>
        {eigenNaam ? `Welkom, ${eigenNaam}.` : 'Welkom.'} Hier zie je wie met jou wil kennismaken.
      </p>

      {fout && <p role="alert" style={{ color: '#9E5A18', fontWeight: 700 }}>{fout}</p>}

      {!voorstellenKlaar && (
        <div style={{ ...card, marginBottom: 24 }}>
          <p style={hulptekst}>De kennismakingen zijn nu even niet op te halen. Probeer het later nog eens.</p>
        </div>
      )}

      {/* 1. Een klant heeft jou gekozen: aannemen of niet. */}
      {nieuw.length > 0 && (
        <section style={{ marginBottom: 28 }}>
          <p style={kopje}>Nieuw: een klant wil met jou kennismaken</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {nieuw.map((v) => (
              <div key={v.id} style={{ ...card, borderColor: '#FFBE0A', background: '#FFFBF2' }}>
                <div style={{ fontWeight: 700, fontSize: 19 }}>{v.plaats}</div>
                <div style={{ fontSize: 16, marginTop: 4 }}>{vormLabel(v.vorm)}</div>
                {v.wens && <p style={{ fontSize: 16, lineHeight: 1.6, margin: '10px 0 0', whiteSpace: 'pre-wrap' }}>{v.wens}</p>}
                <p style={{ ...hulptekst, marginTop: 12 }}>
                  Neem je aan, dan betaal je {euroCent(v.kennismaking_cent)} (incl. btw). Daarna zie je de naam en de
                  contactgegevens. Gaan jullie na twee weken samen verder, dan volgt {euroCent(v.vervolg_cent)}.
                </p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 16 }}>
                  <button
                    style={{ ...knop, opacity: bezig === v.id ? 0.7 : 1 }}
                    disabled={bezig === v.id}
                    onClick={() => doe(v.id, 'neem_kennismaking_aan', {}, `Je neemt deze kennismaking aan. Er komt een afrekening van ${euroCent(v.kennismaking_cent)} klaar te staan. Doorgaan?`)}
                  >
                    Kennismaking aannemen
                  </button>
                  <button
                    style={knopLicht}
                    disabled={bezig === v.id}
                    onClick={() => doe(v.id, 'wijs_kennismaking_af', {}, 'Je neemt deze kennismaking niet aan. De klant kiest dan een andere trainer. Doorgaan?')}
                  >
                    Niet aannemen
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 2. Aangenomen, nog niet betaald. */}
      {teBetalen.length > 0 && (
        <section style={{ marginBottom: 28 }}>
          <p style={kopje}>Aangenomen, nog te betalen</p>
          {teBetalen.map((v) => (
            <div key={v.id} style={{ ...card, marginBottom: 10 }}>
              <div style={{ fontWeight: 700, fontSize: 18 }}>{v.plaats} · {vormLabel(v.vorm)}</div>
              <p style={{ ...hulptekst, marginTop: 6 }}>
                Betaal de afrekening hieronder. Daarna zie je hier de naam en de contactgegevens van je klant.
              </p>
            </div>
          ))}
        </section>
      )}

      <PartnerBetalingen key={versie} trainerIds={trainerIds} />

      {/* 3. Klanten met wie je mag kennismaken. */}
      <section style={{ marginBottom: 28 }}>
        <p style={kopje}>Jouw klanten</p>
        {klanten.length === 0 ? (
          <p style={hulptekst}>Nog geen klanten. Zodra een kennismaking is aangenomen en betaald, staat de klant hier.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {klanten.map((v) => (
              <div key={v.id} style={card}>
                <div style={{ fontWeight: 700, fontSize: 19 }}>{v.klant_naam} · {v.plaats}</div>
                <div style={{ fontSize: 16, marginTop: 4 }}>{vormLabel(v.vorm)}</div>
                {v.wens && <p style={{ fontSize: 16, lineHeight: 1.6, margin: '10px 0 0', whiteSpace: 'pre-wrap' }}>{v.wens}</p>}
                <div style={{ fontSize: 17, marginTop: 12, lineHeight: 1.7 }}>
                  {v.klant_email && (
                    <div>
                      <a href={`mailto:${v.klant_email}`} style={{ color: '#B34500', fontWeight: 700 }}>{v.klant_email}</a>
                    </div>
                  )}
                  {v.klant_telefoon && (
                    <div>
                      <a href={`tel:${v.klant_telefoon.replace(/[^\d+]/g, '')}`} style={{ color: '#B34500', fontWeight: 700 }}>{v.klant_telefoon}</a>
                    </div>
                  )}
                </div>
                <p style={{ ...hulptekst, marginTop: 10 }}>Neem binnen een paar dagen zelf contact op. De afspraken maak je samen met de klant.</p>

                {v.vraag_vervolg && (
                  <div style={{ marginTop: 16, background: '#FFF1DC', border: '2px solid #FFBE0A', borderRadius: 16, padding: 16 }}>
                    <div style={{ fontWeight: 700, fontSize: 17 }}>Twee weken verder. Gaan jullie samen door?</div>
                    <p style={{ ...hulptekst, marginTop: 6 }}>
                      Zegt de klant ook ja, dan volgt een afrekening van {euroCent(v.vervolg_cent)} (incl. btw).
                    </p>
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 12 }}>
                      <button style={knop} disabled={bezig === v.id} onClick={() => doe(v.id, 'meld_vervolg', { p_verder: true })}>Ja, we gaan door</button>
                      <button style={knopLicht} disabled={bezig === v.id} onClick={() => doe(v.id, 'meld_vervolg', { p_verder: false })}>Nee</button>
                    </div>
                  </div>
                )}
                {v.trainer_verder !== null && (
                  <p style={{ ...hulptekst, marginTop: 12 }}>
                    Je hebt doorgegeven: {v.trainer_verder ? 'we gaan samen door.' : 'we gaan niet door.'}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 4. Voorgesteld, de klant heeft nog niet gekozen. */}
      {wachtend.length > 0 && (
        <section style={{ marginBottom: 28 }}>
          <p style={kopje}>Je bent voorgesteld</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {wachtend.map((v) => (
              <div key={v.id} style={{ ...card, padding: '14px 16px' }}>
                <div style={{ fontWeight: 700 }}>{v.plaats} · {vormLabel(v.vorm)}</div>
                <div style={{ fontSize: 15, color: '#6F5A48', marginTop: 2 }}>De klant kiest uit hooguit drie trainers. Je hoort het hier.</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. Wat de klant over jou leest. */}
      {profiel && (
        <section style={{ marginBottom: 28 }}>
          <p style={kopje}>Zo stellen wij jou voor</p>
          <div style={card}>
            <p style={hulptekst}>Dit leest een klant als wij jou voorstellen. Schrijf het zoals je het zelf zou vertellen.</p>
            <label style={label}>
              Over jou
              <textarea
                value={profiel.intro}
                maxLength={800}
                rows={5}
                onChange={(e) => setProfiel({ ...profiel, intro: e.target.value })}
                style={{ ...veld, minHeight: 130, lineHeight: 1.5, resize: 'vertical' }}
              />
            </label>
            <label style={label}>
              Wat kost een kennismaking bij jou?
              <span style={{ display: 'block', fontWeight: 400, fontSize: 15, color: '#6F5A48' }}>Bijvoorbeeld: gratis, of € 25 voor een uur.</span>
              <input value={profiel.kennismaking_prijs} maxLength={200} onChange={(e) => setProfiel({ ...profiel, kennismaking_prijs: e.target.value })} style={veld} />
            </label>
            <label style={label}>
              Je website (als je die hebt)
              <input value={profiel.website} maxLength={200} onChange={(e) => setProfiel({ ...profiel, website: e.target.value })} style={veld} />
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', marginTop: 18 }}>
              <button style={knopLicht} onClick={bewaarProfiel}>Opslaan</button>
              {profielMelding && <span role="status" style={{ fontWeight: 700, color: '#9E5A18' }}>{profielMelding}</span>}
            </div>
          </div>
        </section>
      )}

      {/* 6. Papieren nasturen. */}
      <section style={{ marginBottom: 28 }}>
        <p style={kopje}>Papieren nasturen</p>
        <div style={card}>
          <p style={hulptekst}>
            Een nieuwe VOG, een nieuw polisblad of een ander document? Mail het naar{' '}
            <a href={`mailto:${HULP_EMAIL}?subject=Document%20nasturen%20Blijf%20Sterk`} style={{ color: '#B34500', fontWeight: 700 }}>{HULP_EMAIL}</a>
            . Zet je partnernummer erbij.
          </p>
        </div>
      </section>

      <Link
        href="/gesprekken"
        style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', color: '#2B1B0E', ...card, padding: '14px 16px', marginBottom: 28 }}
      >
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: 16 }}>Gesprekken</div>
          <div style={{ fontSize: 15, color: '#6F5A48', marginTop: 2 }}>Berichten via het platform</div>
        </div>
        <span style={{ color: '#B34500', fontWeight: 800, fontSize: 20 }}>→</span>
      </Link>

      {reviews.length > 0 && (
        <section>
          <p style={kopje}>Reviews{gemiddelde ? ` · gemiddeld ${gemiddelde}` : ''}</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {reviews.map((r) => (
              <div key={r.id} style={{ ...card, padding: '14px 16px' }}>
                <p style={{ margin: 0 }}>{'⭐'.repeat(r.rating)} {r.tekst}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
