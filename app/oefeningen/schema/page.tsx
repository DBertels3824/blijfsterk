'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { OEFENINGEN } from '@/lib/oefeningen';
import { WEEKSCHEMA, berekenWeekstatus, type Weekstatus } from '@/lib/weekschema';

const card: React.CSSProperties = {
  borderRadius: 24,
  border: '2px solid #F3E4C8',
  background: '#FFFFFF',
  padding: 20,
};

function startVanDeWeek(): Date {
  const nu = new Date();
  const dagIndex = (nu.getDay() + 6) % 7; // 0 = maandag
  const maandag = new Date(nu);
  maandag.setDate(nu.getDate() - dagIndex);
  maandag.setHours(0, 0, 0, 0);
  return maandag;
}

const statusKleur: Record<Weekstatus['soort'], { achtergrond: string; rand: string; tekst: string }> = {
  gehaald: { achtergrond: '#EAF6E9', rand: '#BFE3BC', tekst: '#2E7D32' },
  op_schema: { achtergrond: '#FFF8EE', rand: '#F3E4C8', tekst: '#6F5A48' },
  risico: { achtergrond: '#FDEDEA', rand: '#F4C2B8', tekst: '#B3261E' },
};

export default function WeekschemaPagina() {
  // Open site: het weekschema is voor iedereen. De eigen voortgang tonen we alleen
  // aan wie (nog) een account heeft en is ingelogd.
  const [ingelogd, setIngelogd] = useState(false);
  const [weekstatus, setWeekstatus] = useState<Weekstatus | null>(null);
  const [totaal, setTotaal] = useState(0);

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) return;

      const { count } = await supabase
        .from('voortgang')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', data.user.id);
      setTotaal(count || 0);

      const maandag = startVanDeWeek();
      const { data: weekData } = await supabase
        .from('voortgang')
        .select('created_at')
        .eq('user_id', data.user.id)
        .gte('created_at', maandag.toISOString());

      if (weekData) {
        const dagenMetTraining = new Set(
          weekData.map((rij: any) => (new Date(rij.created_at).getDay() + 6) % 7)
        );
        setWeekstatus(berekenWeekstatus(dagenMetTraining.size));
      }

      setIngelogd(true);
    });
  }, []);

  return (
    <div style={{ maxWidth: 640, margin: '0 auto', padding: '24px 20px 60px' }}>
      <Link href="/oefeningen" style={{ display: 'inline-block', fontSize: 16, fontWeight: 700, color: '#B34500', textDecoration: 'none', padding: '8px 0' }}>
        ← Terug naar de oefeningen
      </Link>

      <h1 style={{ fontSize: 26, margin: '10px 0 6px' }}>Weekschema</h1>

      {ingelogd && (
        <p style={{ color: '#6F5A48', margin: '0 0 16px' }}>
          {totaal === 0
            ? 'Nog geen oefening afgevinkt. Elke oefening die je doet, telt mee.'
            : `In totaal ${totaal} ${totaal === 1 ? 'oefening' : 'oefeningen'} afgevinkt. Goed bezig.`}
        </p>
      )}

      {ingelogd && weekstatus && (
        <div
          style={{
            fontSize: 15, fontWeight: 700, lineHeight: 1.6, borderRadius: 14, padding: '12px 16px', marginBottom: 16,
            background: statusKleur[weekstatus.soort].achtergrond,
            border: `2px solid ${statusKleur[weekstatus.soort].rand}`,
            color: statusKleur[weekstatus.soort].tekst,
          }}
        >
          {weekstatus.bericht}
        </div>
      )}

      <p style={{ color: '#6F5A48', fontSize: 16, margin: '0 0 12px' }}>
        Drie trainingsdagen per week, opgebouwd uit de oefeningen.
      </p>

      <div style={{ fontSize: 15, color: '#6F5A48', lineHeight: 1.6, background: '#FFF8EE', borderRadius: 14, padding: '12px 16px', marginBottom: 24 }}>
        Dit is een algemeen voorbeeld, geen persoonlijk schema. Pas de dagen zelf aan op je eigen ritme — bouw rustig
        op en las minimaal 1 rustdag in tussen twee trainingsdagen. Twijfel je? Overleg met je huisarts of
        fysiotherapeut.
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {WEEKSCHEMA.map((item) => (
          <div key={item.dag} style={card}>
            <p style={{ fontWeight: 800, fontSize: 15, textTransform: 'uppercase', letterSpacing: '0.04em', color: '#6F5A48', marginBottom: 12 }}>
              {item.dag}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {item.categorieen.map((categorie) => {
                const oefeningen = OEFENINGEN.filter((o) => o.categorie === categorie);
                return (
                  <div key={categorie}>
                    <p style={{ fontWeight: 700, fontSize: 16, margin: '0 0 4px' }}>{categorie}</p>
                    <p style={{ fontSize: 15, color: '#5A4636', margin: 0, lineHeight: 1.6 }}>
                      {oefeningen.map((o) => o.naam).join(' · ')}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <p style={{ fontSize: 16, color: '#6F5A48', margin: '20px 0 16px', lineHeight: 1.6 }}>
        Bij elke oefening staan de uitleg, de stappen en de veiligheidstips.
      </p>
      <Link
        href="/oefeningen"
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 54, borderRadius: 999,
          fontWeight: 700, fontSize: 16.5, textDecoration: 'none', color: '#3A1E00',
          background: 'linear-gradient(135deg,#FFBE0A,#FF8601)',
        }}
      >
        Naar de oefeningen
      </Link>
    </div>
  );
}
