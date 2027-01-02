'use client';

import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { ADMIN_EMAIL } from '@/lib/admin';
import { PLEKKEN, PLEK_NAAM, SOORT_NAAM, WEEKMIX, medischRisico, type BerichtSoort, type Plek, type SocialBericht } from '@/lib/feitenbank';
import type { PlekStand } from '@/lib/socials-plaatsen';

// Het weekplan voor de socials. De weekplanner (AI) maakt zeven berichten als voorstel.
// Dirk past aan, keurt goed en plaatst zelf. Er wordt niets vanzelf geplaatst.
// Het plan staat in de database (tabel social_berichten), zodat de dagelijkse taak
// goedgekeurde berichten kan plaatsen zodra de socials gekoppeld zijn.

type Status = 'concept' | 'goedgekeurd' | 'geplaatst' | 'deels_geplaatst' | 'mislukt';
type Regel = {
  id: string;
  created_at: string;
  plan_id: string;
  dag: string;
  soort: BerichtSoort;
  tekst: string;
  bron: string | null;
  bijschrift: Record<Plek, string>;
  wat_dirk_doet: string | null;
  let_op: string | null;
  plaatsen_op: string | null;
  status: Status;
  plaatsing: Partial<Record<Plek, PlekStand>>;
};

const STATUS_NAAM: Record<Status, string> = {
  concept: 'Nog niet goedgekeurd',
  goedgekeurd: 'Goedgekeurd, wacht op plaatsen',
  geplaatst: 'Geplaatst',
  deels_geplaatst: 'Op een deel van de plekken geplaatst',
  mislukt: 'Plaatsen is mislukt',
};
const STAND_NAAM: Record<PlekStand['stand'], string> = {
  geplaatst: 'geplaatst',
  mislukt: 'mislukt',
  niet_gekoppeld: 'nog niet gekoppeld',
};

const volgorde = (dag: string) => WEEKMIX.findIndex((w) => w.dag === dag);

// De datum van de eerstvolgende maandag plus een aantal dagen, als jjjj-mm-dd.
function datumVanaf(maandag: Date, dagen: number): string {
  const d = new Date(maandag);
  d.setDate(d.getDate() + dagen);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function volgendeMaandag(): Date {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + (((8 - d.getDay()) % 7) || 7));
  return d;
}

const kaart: CSSProperties = { background: '#FFFFFF', border: '2px solid #F3E4C8', borderRadius: 20, padding: 20 };
const knop: CSSProperties = {
  fontFamily: 'inherit', fontSize: 17, fontWeight: 700, minHeight: 52, padding: '0 22px', borderRadius: 14,
  border: 'none', background: '#FFBE0A', color: '#2B1B0E', cursor: 'pointer',
};
const knopLicht: CSSProperties = { ...knop, background: '#FFFFFF', border: '2px solid #F3E4C8', fontWeight: 600 };
const veld: CSSProperties = {
  fontFamily: 'inherit', fontSize: 16, lineHeight: 1.5, width: '100%', boxSizing: 'border-box', padding: '10px 12px',
  borderRadius: 12, border: '2px solid #F3E4C8', color: '#2B1B0E', background: '#FFFDF8', resize: 'vertical',
};
const hulp: CSSProperties = { color: '#6F5A48', fontSize: 15 };

// Het plaatje in de huisstijl. De code tekent het; er komt geen beeld-AI aan te pas.
async function maakPlaatje(tekst: string, bron: string | null): Promise<string> {
  const maat = 1080;
  const doek = document.createElement('canvas');
  doek.width = maat;
  doek.height = maat;
  const ctx = doek.getContext('2d');
  if (!ctx) throw new Error('Geen tekenvlak');
  try {
    await document.fonts.load('700 80px "IBM Plex Sans"');
  } catch {
    // Lettertype niet geladen: de browser kiest dan een ander.
  }
  const verloop = ctx.createLinearGradient(0, 0, maat, maat);
  verloop.addColorStop(0, '#FFBE0A');
  verloop.addColorStop(1, '#FF8601');
  ctx.fillStyle = verloop;
  ctx.fillRect(0, 0, maat, maat);

  const rand = 96;
  const breed = maat - rand * 2;
  ctx.fillStyle = '#2B1B0E';
  ctx.textBaseline = 'top';

  // Zoek de grootste letter waarbij de tekst in hooguit zes regels past.
  let grootte = 92;
  let regels: string[] = [];
  for (; grootte >= 48; grootte -= 4) {
    ctx.font = `700 ${grootte}px "IBM Plex Sans", Arial, sans-serif`;
    regels = [];
    let regel = '';
    for (const woord of tekst.split(/\s+/)) {
      const proef = regel ? `${regel} ${woord}` : woord;
      if (ctx.measureText(proef).width > breed && regel) {
        regels.push(regel);
        regel = woord;
      } else regel = proef;
    }
    if (regel) regels.push(regel);
    if (regels.length <= 6) break;
  }
  const hoogte = grootte * 1.22;
  let y = (maat - 150 - regels.length * hoogte) / 2;
  if (y < rand) y = rand;
  for (const r of regels) {
    ctx.fillText(r, rand, y);
    y += hoogte;
  }

  ctx.textBaseline = 'alphabetic';
  if (bron) {
    ctx.font = '400 30px "IBM Plex Sans", Arial, sans-serif';
    ctx.fillText(bron, rand, maat - 150);
  }
  ctx.font = '700 44px "IBM Plex Sans", Arial, sans-serif';
  ctx.fillText('Blijf Sterk', rand, maat - 84);
  ctx.font = '400 32px "IBM Plex Sans", Arial, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('blijfsterk.nl', maat - rand, maat - 84);
  return doek.toDataURL('image/png');
}

export default function SocialsAdmin() {
  const router = useRouter();
  const [toegestaan, setToegestaan] = useState<boolean | null>(null);
  const [plan, setPlan] = useState<Regel[] | null>(null);
  const [thema, setThema] = useState('');
  const [bezig, setBezig] = useState(false);
  const [fout, setFout] = useState('');
  const [geweigerd, setGeweigerd] = useState<string[]>([]);
  const [gekopieerd, setGekopieerd] = useState('');

  // Haalt het nieuwste weekplan op.
  const laadPlan = async () => {
    const { data, error } = await supabase.from('social_berichten').select('*').order('created_at', { ascending: false }).limit(60);
    if (error) {
      setFout('Het weekplan ophalen lukte niet.');
      return;
    }
    const rijen = (data || []) as Regel[];
    const nieuwste = rijen[0]?.plan_id;
    setPlan(nieuwste ? rijen.filter((r) => r.plan_id === nieuwste).sort((x, y) => volgorde(x.dag) - volgorde(y.dag)) : null);
  };

  useEffect(() => {
    const laad = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return router.push('/login');
      if (user.email !== ADMIN_EMAIL) return router.push('/dashboard');
      setToegestaan(true);
      await laadPlan();
    };
    laad();
  }, [router]);

  // Past het scherm aan. Opslaan gebeurt apart (bij het verlaten van een veld).
  const wijzig = (i: number, stuk: Partial<Regel>) => {
    setPlan((oud) => (oud ? oud.map((b, n) => (n === i ? { ...b, ...stuk } : b)) : oud));
  };

  const slaOp = async (b: Regel, stuk: Partial<Regel>) => {
    const { error } = await supabase.from('social_berichten').update(stuk).eq('id', b.id);
    if (error) setFout('Opslaan lukte niet. Probeer het nog eens.');
  };

  // Na het aanpassen van een tekst kijkt de code opnieuw naar woorden die op een medische belofte wijzen.
  const slaTekstOp = async (i: number) => {
    const b = plan?.[i];
    if (!b) return;
    const let_op = medischRisico([b.tekst, ...PLEKKEN.map((p) => b.bijschrift[p] || '')].join(' ')) || null;
    wijzig(i, { let_op });
    await slaOp(b, { tekst: b.tekst, bijschrift: b.bijschrift, let_op });
  };

  const keurGoed = async (i: number, aan: boolean) => {
    const b = plan?.[i];
    if (!b) return;
    if (aan && !b.plaatsen_op) {
      setFout('Kies eerst een dag waarop het bericht geplaatst moet worden.');
      return;
    }
    const status: Status = aan ? 'goedgekeurd' : 'concept';
    wijzig(i, { status });
    await slaOp(b, { status });
  };

  const maakPlan = async () => {
    if (plan && !window.confirm('Er staat al een weekplan. Je krijgt een nieuw plan te zien; het oude blijft bewaard en goedgekeurde berichten daaruit worden nog geplaatst. Doorgaan?')) return;
    setBezig(true);
    setFout('');
    setGeweigerd([]);
    try {
      const { data: eerder } = await supabase.from('social_berichten').select('tekst').neq('status', 'concept').order('created_at', { ascending: false }).limit(40);
      const { data: { session } } = await supabase.auth.getSession();
      const res = await fetch('/api/socials/weekplan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session?.access_token || ''}` },
        body: JSON.stringify({ thema, alGebruikt: (eerder || []).map((e) => e.tekst) }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setFout(data.fout || 'Het weekplan maken lukte niet. Probeer het nog eens.');
      } else {
        const plan_id = crypto.randomUUID();
        const maandag = volgendeMaandag();
        const rijen = (data.berichten as SocialBericht[]).map((b) => ({
          plan_id,
          dag: b.dag,
          soort: b.soort,
          tekst: b.tekst,
          feit_id: b.feitId,
          bron: b.bron,
          bijschrift: b.bijschrift,
          wat_dirk_doet: b.watDirkDoet,
          let_op: b.letOp,
          plaatsen_op: datumVanaf(maandag, Math.max(0, volgorde(b.dag))),
        }));
        const { error } = await supabase.from('social_berichten').insert(rijen);
        if (error) setFout('Het weekplan is gemaakt, maar opslaan lukte niet. Probeer het nog eens.');
        else await laadPlan();
        setGeweigerd(data.geweigerd || []);
      }
    } catch {
      setFout('Het weekplan maken lukte niet. Probeer het nog eens.');
    }
    setBezig(false);
  };

  const kopieer = async (tekst: string, naam: string) => {
    try {
      await navigator.clipboard.writeText(tekst);
      setGekopieerd(naam);
      setTimeout(() => setGekopieerd(''), 2000);
    } catch {
      setFout('Kopiëren lukte niet. Selecteer de tekst en kopieer hem zelf.');
    }
  };

  const slaPlaatjeOp = async (b: Regel) => {
    try {
      const url = await maakPlaatje(b.tekst, b.bron);
      const link = document.createElement('a');
      link.href = url;
      link.download = `blijfsterk-${b.dag.toLowerCase()}.png`;
      link.click();
    } catch {
      setFout('Het plaatje maken lukte niet.');
    }
  };

  if (toegestaan === null) return <p style={{ padding: 24 }}>Laden...</p>;
  if (!toegestaan) return null;

  const aantalGoed = plan ? plan.filter((b) => b.status !== 'concept').length : 0;

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '24px 20px 80px' }}>
      <h1 style={{ fontSize: 28, margin: '0 0 6px' }}>Socials: het weekplan</h1>
      <p style={{ ...hulp, fontSize: 16, margin: '0 0 20px' }}>
        Alleen zichtbaar voor jou. De weekplanner maakt zeven berichten als voorstel. Jij past aan, keurt goed en plaatst
        zelf. Vanzelf plaatsen kan pas als Facebook, Instagram en LinkedIn gekoppeld zijn. Dat is nog niet zo: tot dan
        gaat er niets de deur uit en gebruik je de kopieerknoppen.
      </p>

      <div style={kaart}>
        <label style={{ display: 'block', fontWeight: 700 }}>
          Thema van de week (mag je leeg laten)
          <span style={{ ...hulp, display: 'block', fontWeight: 400, marginTop: 2 }}>
            Bijvoorbeeld: &ldquo;de trap op&rdquo; of &ldquo;samen trainen&rdquo;.
          </span>
          <input value={thema} onChange={(e) => setThema(e.target.value)} maxLength={200} style={{ ...veld, marginTop: 8, minHeight: 52 }} />
        </label>
        <div style={{ marginTop: 16 }}>
          <button onClick={maakPlan} disabled={bezig} style={{ ...knop, opacity: bezig ? 0.6 : 1 }}>
            {bezig ? 'Bezig met schrijven, dit duurt even…' : plan ? 'Maak een nieuw weekplan' : 'Maak een weekplan'}
          </button>
        </div>
        {fout && <p role="alert" style={{ color: '#B3261E', fontWeight: 600, margin: '14px 0 0' }}>{fout}</p>}
        {geweigerd.length > 0 && (
          <div style={{ marginTop: 14, color: '#9E5A18' }}>
            <strong>Door de controle geweigerd:</strong>
            <ul style={{ margin: '4px 0 0', paddingLeft: 20 }}>{geweigerd.map((g) => <li key={g}>{g}</li>)}</ul>
          </div>
        )}
      </div>

      {plan && plan.length > 0 && (
        <>
          <p style={{ ...hulp, margin: '22px 0 12px' }}>
            Gemaakt op {new Date(plan[0].created_at).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' })}.{' '}
            {aantalGoed} van {plan.length} goedgekeurd.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {plan.map((b, i) => {
              const vast = b.status === 'geplaatst';
              return (
              <section key={b.id} style={{ ...kaart, borderColor: b.status === 'concept' ? '#F3E4C8' : b.status === 'mislukt' ? '#B3261E' : '#17705A' }}>
                <h2 style={{ fontSize: 21, margin: 0 }}>{b.dag}</h2>
                <p style={{ ...hulp, margin: '2px 0 14px' }}>{SOORT_NAAM[b.soort]}</p>

                {b.let_op && (
                  <p role="alert" style={{ background: '#FFF1D6', border: '2px solid #9E5A18', borderRadius: 12, padding: '10px 14px', color: '#9E5A18', fontWeight: 600, margin: '0 0 14px' }}>
                    Let op. {b.let_op}
                  </p>
                )}
                {b.wat_dirk_doet && (
                  <p style={{ background: '#FFF8EE', borderRadius: 12, padding: '10px 14px', margin: '0 0 14px' }}>
                    <strong>Dit moet jij regelen:</strong> {b.wat_dirk_doet}
                  </p>
                )}

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 18, alignItems: 'start' }}>
                  <div>
                    <div
                      aria-hidden="true"
                      style={{
                        aspectRatio: '1 / 1', borderRadius: 16, padding: '8%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                        background: 'linear-gradient(135deg, #FFBE0A, #FF8601)', color: '#2B1B0E',
                      }}
                    >
                      <div style={{ fontWeight: 700, fontSize: 'clamp(19px, 2.6vw, 26px)', lineHeight: 1.22, margin: 'auto 0' }}>{b.tekst}</div>
                      <div>
                        {b.bron && <div style={{ fontSize: 15 }}>{b.bron}</div>}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 4 }}>
                          <strong style={{ fontSize: 17 }}>Blijf Sterk</strong>
                          <span style={{ fontSize: 15 }}>blijfsterk.nl</span>
                        </div>
                      </div>
                    </div>
                    <button onClick={() => slaPlaatjeOp(b)} style={{ ...knopLicht, width: '100%', marginTop: 10 }}>Plaatje opslaan</button>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <label style={{ fontWeight: 700 }}>
                      Tekst op het plaatje
                      <textarea value={b.tekst} maxLength={110} rows={3} disabled={vast} onChange={(e) => wijzig(i, { tekst: e.target.value })} onBlur={() => slaTekstOp(i)} style={{ ...veld, marginTop: 6 }} />
                    </label>
                    {PLEKKEN.map((plek: Plek) => (
                      <label key={plek} style={{ fontWeight: 700 }}>
                        Bijschrift {PLEK_NAAM[plek]}
                        <textarea
                          value={b.bijschrift[plek] || ''}
                          rows={4}
                          maxLength={700}
                          disabled={vast}
                          onChange={(e) => wijzig(i, { bijschrift: { ...b.bijschrift, [plek]: e.target.value } })}
                          onBlur={() => slaTekstOp(i)}
                          style={{ ...veld, marginTop: 6 }}
                        />
                        <button type="button" onClick={() => kopieer(b.bijschrift[plek] || '', `${b.dag}-${plek}`)} style={{ ...knopLicht, marginTop: 6, fontSize: 16 }}>
                          {gekopieerd === `${b.dag}-${plek}` ? 'Gekopieerd' : `Kopieer voor ${PLEK_NAAM[plek]}`}
                        </button>
                      </label>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px 28px', marginTop: 16 }}>
                  <label style={{ fontWeight: 700 }}>
                    Plaatsen op
                    <input
                      type="date"
                      value={b.plaatsen_op || ''}
                      disabled={vast}
                      onChange={(e) => {
                        const plaatsen_op = e.target.value || null;
                        wijzig(i, { plaatsen_op });
                        slaOp(b, { plaatsen_op });
                      }}
                      style={{ ...veld, width: 'auto', minHeight: 52, marginLeft: 10 }}
                    />
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 12, minHeight: 52, fontWeight: 700, cursor: vast ? 'default' : 'pointer' }}>
                    <input type="checkbox" checked={b.status !== 'concept'} disabled={vast} onChange={(e) => keurGoed(i, e.target.checked)} style={{ width: 26, height: 26 }} />
                    Goedgekeurd
                  </label>
                </div>
                <p style={{ ...hulp, margin: '10px 0 0' }}>
                  Stand: {STATUS_NAAM[b.status]}.
                  {PLEKKEN.filter((p) => b.plaatsing?.[p]).map((p) => {
                    const st = b.plaatsing[p]!;
                    return ` ${PLEK_NAAM[p]}: ${STAND_NAAM[st.stand]}${st.melding ? ` (${st.melding})` : ''}.`;
                  })}
                </p>
              </section>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
