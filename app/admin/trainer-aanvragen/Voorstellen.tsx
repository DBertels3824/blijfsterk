'use client';

import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { supabase } from '@/lib/supabase';
import { TARIEVEN, inclBtwCent } from '@/lib/juridisch';
import { MAX_VOORSTELLEN } from '@/lib/trainer-aanvragen';
import { euroCent, voorstelStatusLabel } from '@/lib/voorstellen';

// Blok op de beheerpagina: welke trainers (hooguit 3) stelt Dirk voor bij deze aanvraag,
// wie koos de klant, en gaan ze na twee weken door. Alles hier is handwerk van Dirk;
// er gaat niets vanzelf naar de klant of de trainer.

export type TrainerKeuze = { id: string; naam: string; plaats: string };

type Voorstel = {
  id: string;
  trainer_id: string;
  status: string;
  kennismaking_cent: number;
  vervolg_cent: number;
  trainer_verder: boolean | null;
  klant_verder: boolean | null;
  kennismaking_betaling_id: string | null;
};

const klein: CSSProperties = {
  fontFamily: 'inherit', fontWeight: 700, fontSize: 15, minHeight: 44, padding: '0 14px', borderRadius: 999,
  border: '2px solid #FF8601', background: '#FFFFFF', color: '#B34500', cursor: 'pointer',
};

export default function Voorstellen({ aanvraagId, trainers }: { aanvraagId: string; trainers: TrainerKeuze[] }) {
  const [lijst, setLijst] = useState<Voorstel[]>([]);
  const [beschikbaar, setBeschikbaar] = useState(true);
  const [keuze, setKeuze] = useState('');
  const [fout, setFout] = useState('');

  async function laad() {
    const { data, error } = await supabase
      .from('aanvraag_voorstellen')
      .select('id, trainer_id, status, kennismaking_cent, vervolg_cent, trainer_verder, klant_verder, kennismaking_betaling_id')
      .eq('aanvraag_id', aanvraagId)
      .order('aangemaakt_op');
    if (error) {
      setBeschikbaar(false);
      return;
    }
    setLijst((data as Voorstel[]) || []);
  }

  useEffect(() => {
    laad();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aanvraagId]);

  const naam = (id: string) => {
    const t = trainers.find((x) => x.id === id);
    return t ? `${t.naam} · ${t.plaats}` : 'Onbekende trainer';
  };

  async function voegToe() {
    setFout('');
    if (!keuze) return;
    const { error } = await supabase.from('aanvraag_voorstellen').insert({
      aanvraag_id: aanvraagId,
      trainer_id: keuze,
      kennismaking_cent: inclBtwCent(TARIEVEN.kennismaking),
      vervolg_cent: inclBtwCent(TARIEVEN.vervolg),
    });
    if (error) {
      setFout(`Toevoegen lukte niet. Hooguit ${MAX_VOORSTELLEN} trainers per aanvraag, en elke trainer één keer.`);
      return;
    }
    setKeuze('');
    await laad();
  }

  async function werkBij(id: string, velden: Record<string, unknown>) {
    setFout('');
    const { data, error } = await supabase.from('aanvraag_voorstellen').update(velden).eq('id', id).select('id');
    if (error || !data || data.length === 0) setFout('Opslaan lukte niet. Probeer het nog eens.');
    await laad();
  }

  // De klant koos deze trainer. De andere voorgestelde trainers gaan op "klant koos een ander".
  async function klantKoos(v: Voorstel) {
    if (!window.confirm(`De klant wil kennismaken met ${naam(v.trainer_id)}. De trainer ziet dit in zijn dashboard en kan aannemen. Doorgaan?`)) return;
    await werkBij(v.id, { status: 'gekozen' });
    for (const ander of lijst.filter((x) => x.id !== v.id && x.status === 'voorgesteld')) {
      await werkBij(ander.id, { status: 'niet_gekozen' });
    }
  }

  async function haalWeg(v: Voorstel) {
    if (!window.confirm(`${naam(v.trainer_id)} weghalen bij deze aanvraag?`)) return;
    setFout('');
    const { error } = await supabase.from('aanvraag_voorstellen').delete().eq('id', v.id);
    if (error) setFout('Weghalen lukte niet.');
    await laad();
  }

  if (!beschikbaar) {
    return <p style={{ fontSize: 15, color: '#6F5A48', margin: '14px 0 0' }}>Trainers koppelen kan nog niet: de database is hiervoor nog niet aangepast.</p>;
  }

  const vrij = trainers.filter((t) => !lijst.some((v) => v.trainer_id === t.id));

  return (
    <div style={{ marginTop: 16, borderTop: '2px solid #F3E4C8', paddingTop: 14 }}>
      <div style={{ fontWeight: 700, fontSize: 16 }}>Voorgestelde trainers ({lijst.length} van {MAX_VOORSTELLEN})</div>
      {fout && <p role="alert" style={{ color: '#9E5A18', fontWeight: 700, fontSize: 15, margin: '8px 0 0' }}>{fout}</p>}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10 }}>
        {lijst.map((v) => (
          <div key={v.id} style={{ background: '#FFF8EE', borderRadius: 14, padding: '12px 14px' }}>
            <div style={{ fontWeight: 700, fontSize: 16 }}>{naam(v.trainer_id)}</div>
            <div style={{ fontSize: 15, color: '#6F5A48', marginTop: 2 }}>
              {voorstelStatusLabel(v.status)} · kennismaking {euroCent(v.kennismaking_cent)}, vervolg {euroCent(v.vervolg_cent)}
            </div>
            {v.status === 'aangenomen' && (
              <div style={{ fontSize: 15, marginTop: 6 }}>
                Trainer na twee weken: <strong>{v.trainer_verder === null ? 'nog niets gezegd' : v.trainer_verder ? 'gaat door' : 'gaat niet door'}</strong>
                {' · '}Klant: <strong>{v.klant_verder === null ? 'nog niet gevraagd' : v.klant_verder ? 'gaat door' : 'gaat niet door'}</strong>
              </div>
            )}
            {v.status === 'aangenomen' && v.trainer_verder && v.klant_verder && (
              <div style={{ fontSize: 15, marginTop: 6, color: '#9E5A18', fontWeight: 700 }}>
                Beiden gaan door: maak de afrekening van {euroCent(v.vervolg_cent)} aan bij Betalingen.
              </div>
            )}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
              {v.status === 'voorgesteld' && <button style={klein} onClick={() => klantKoos(v)}>Klant koos deze trainer</button>}
              {v.status === 'aangenomen' && (
                <>
                  <button style={klein} onClick={() => werkBij(v.id, { klant_verder: true, klant_verder_op: new Date().toISOString() })}>Klant gaat door</button>
                  <button style={klein} onClick={() => werkBij(v.id, { klant_verder: false, klant_verder_op: new Date().toISOString() })}>Klant gaat niet door</button>
                </>
              )}
              {!v.kennismaking_betaling_id && <button style={{ ...klein, borderColor: '#E9D5B0', color: '#6F5A48' }} onClick={() => haalWeg(v)}>Weghalen</button>}
            </div>
          </div>
        ))}
      </div>

      {lijst.length < MAX_VOORSTELLEN && (
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
          <select
            aria-label="Trainer toevoegen"
            value={keuze}
            onChange={(e) => setKeuze(e.target.value)}
            style={{ fontFamily: 'inherit', flex: '1 1 220px', minHeight: 52, padding: '0 14px', borderRadius: 14, border: '2px solid #E9D5B0', fontSize: 16, background: '#FFFFFF' }}
          >
            <option value="">Kies een trainer…</option>
            {vrij.map((t) => (
              <option key={t.id} value={t.id}>{t.naam} · {t.plaats}</option>
            ))}
          </select>
          <button style={{ ...klein, minHeight: 52 }} onClick={voegToe} disabled={!keuze}>Voorstellen</button>
        </div>
      )}
    </div>
  );
}
