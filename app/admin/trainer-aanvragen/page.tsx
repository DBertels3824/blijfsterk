'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { ADMIN_EMAIL, POSTVAK_EMAIL } from '@/lib/admin';
import Voorstellen, { type TrainerKeuze } from './Voorstellen';
import { STATUSSEN, bevestigingOnderwerp, bevestigingTekst, statusLabel, vormLabel, type AanvraagStatus, type TrainerAanvraag } from '@/lib/trainer-aanvragen';

// Alleen voor Dirk: de aanvragen van bezoekers die een trainer zoeken.
// Hier gaat niets automatisch de deur uit. Dirk zoekt, mailt en zet zelf de stand.

export default function TrainerAanvragenAdmin() {
  const router = useRouter();
  const [toegestaan, setToegestaan] = useState<boolean | null>(null);
  const [lijst, setLijst] = useState<TrainerAanvraag[]>([]);
  const [trainers, setTrainers] = useState<TrainerKeuze[]>([]);
  const [laden, setLaden] = useState(true);
  const [fout, setFout] = useState('');

  useEffect(() => {
    const laad = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push('/login');
        return;
      }
      if (user.email !== ADMIN_EMAIL) {
        router.push('/dashboard');
        return;
      }
      setToegestaan(true);

      const { data, error } = await supabase
        .from('trainer_aanvragen')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) setFout('De aanvragen konden niet worden opgehaald. Bestaat de tabel trainer_aanvragen al?');
      setLijst((data as TrainerAanvraag[]) || []);
      // Alleen trainers met een eigen account: zonder inlog kan een trainer niets aannemen.
      const { data: t } = await supabase.from('trainers').select('id, naam, plaats').not('user_id', 'is', null).order('naam');
      setTrainers((t as TrainerKeuze[]) || []);
      setLaden(false);
    };
    laad();
  }, [router]);

  const zetStatus = async (id: string, status: AanvraagStatus) => {
    setFout('');
    const { data, error } = await supabase
      .from('trainer_aanvragen')
      .update({ status })
      .eq('id', id)
      .select('id');
    if (error || !data || data.length === 0) {
      setFout('Opslaan lukte niet. Probeer het nog eens.');
      return;
    }
    setLijst((oud) => oud.map((a) => (a.id === id ? { ...a, status } : a)));
  };

  if (toegestaan === null || laden) return <p style={{ padding: 24 }}>Laden...</p>;
  if (!toegestaan) return null;

  const open = lijst.filter((a) => a.status === 'nieuw' || a.status === 'bezig').length;

  return (
    <div style={{ maxWidth: 680, margin: '0 auto', padding: '24px 20px 60px' }}>
      <h1 style={{ fontSize: 26, margin: '0 0 6px' }}>Aanvragen voor een trainer</h1>
      <p style={{ color: '#6F5A48', margin: '0 0 8px' }}>
        Alleen zichtbaar voor jou · {lijst.length} aanvra{lijst.length === 1 ? 'ag' : 'gen'}, {open} nog open
      </p>
      <p style={{ color: '#6F5A48', margin: '0 0 24px', fontSize: 16 }}>
        Er gaat niets vanzelf naar een trainer of naar de klant. Jij zoekt, mailt en zet hier de stand.{' '}
        <Link href="/admin/trainers-zoeken" style={{ color: '#B34500', fontWeight: 700 }}>Trainers zoeken →</Link>
      </p>

      {fout && <p role="alert" style={{ color: '#9E5A18', fontWeight: 700 }}>{fout}</p>}

      {lijst.length === 0 ? (
        <p style={{ color: '#6F5A48' }}>Nog geen aanvragen.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {lijst.map((a) => (
            <div key={a.id} style={{ borderRadius: 18, border: '2px solid #F3E4C8', background: '#FFFFFF', padding: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                <div style={{ fontWeight: 700, fontSize: 18 }}>{a.naam} · {a.plaats}</div>
                <div style={{ color: '#6F5A48', fontSize: 15 }}>
                  {new Date(a.created_at).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' })}
                </div>
              </div>
              <div style={{ fontSize: 16, marginTop: 6 }}>{vormLabel(a.vorm)}</div>
              {a.wens && <p style={{ fontSize: 16, lineHeight: 1.6, margin: '8px 0 0', whiteSpace: 'pre-wrap' }}>{a.wens}</p>}
              <div style={{ color: '#6F5A48', fontSize: 16, marginTop: 8 }}>
                <a href={`mailto:${a.email}`} style={{ color: '#B34500', fontWeight: 700 }}>{a.email}</a>
                {a.telefoon ? ` · ${a.telefoon}` : ''}
              </div>
              {/* Tussenstap zolang de maildienst niet werkt: de bevestiging openen in Dirks eigen
                  mailprogramma, al ingevuld. Dirk drukt zelf op verzenden. */}
              <a
                href={`mailto:${encodeURIComponent(a.email)}?cc=${encodeURIComponent(POSTVAK_EMAIL)}&subject=${encodeURIComponent(bevestigingOnderwerp())}&body=${encodeURIComponent(bevestigingTekst(a, 'https://www.blijfsterk.nl'))}`}
                style={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, marginTop: 8, fontWeight: 700, fontSize: 16, color: '#B34500' }}
              >
                Bevestiging openen in mijn mailprogramma →
              </a>
              <label style={{ display: 'block', fontWeight: 700, fontSize: 15, marginTop: 14 }}>
                Stand: {statusLabel(a.status)}
                <select
                  value={a.status}
                  onChange={(e) => zetStatus(a.id, e.target.value as AanvraagStatus)}
                  style={{
                    fontFamily: 'inherit',
                    display: 'block',
                    marginTop: 6,
                    minHeight: 52,
                    padding: '0 14px',
                    borderRadius: 14,
                    border: '2px solid #E9D5B0',
                    fontSize: 16,
                    width: '100%',
                    background: '#FFFFFF',
                  }}
                >
                  {STATUSSEN.map((s) => (
                    <option key={s.waarde} value={s.waarde}>{s.label}</option>
                  ))}
                </select>
              </label>
              <Voorstellen aanvraagId={a.id} trainers={trainers} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
