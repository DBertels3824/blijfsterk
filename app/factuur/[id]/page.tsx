'use client';

import { use, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { afzenderRegels, berekenBedragen, BTW_VRIJ_TEKST, euro, factuurDatum } from '@/lib/factuur';

// De factuur van één betaling, om te bekijken en af te drukken.
// Alleen de partner zelf en de beheerder kunnen hem zien: de database geeft
// een ander geen rij terug (RLS op de tabel betalingen).

type Rij = {
  id: string;
  partnernummer: string;
  trainer_id: string | null;
  omschrijving: string;
  bedrag_cent: number;
  status: string;
  betaald_op: string | null;
  factuurnummer: string | null;
};

type Partner = { naam: string; plaats: string | null };

export default function FactuurPagina({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [rij, setRij] = useState<Rij | null>(null);
  const [partner, setPartner] = useState<Partner | null>(null);
  const [laden, setLaden] = useState(true);

  useEffect(() => {
    const laad = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push('/login');
        return;
      }
      const { data } = await supabase
        .from('betalingen')
        .select('id, partnernummer, trainer_id, omschrijving, bedrag_cent, status, betaald_op, factuurnummer')
        .eq('id', id)
        .maybeSingle();
      const betaling = data as Rij | null;
      setRij(betaling);
      if (betaling?.trainer_id) {
        const { data: p } = await supabase.from('trainers').select('naam, plaats').eq('id', betaling.trainer_id).maybeSingle();
        setPartner(p as Partner | null);
      }
      setLaden(false);
    };
    laad();
  }, [id, router]);

  if (laden) return <p style={{ padding: 24 }}>Laden...</p>;

  if (!rij || !rij.factuurnummer || rij.status !== 'betaald' || !rij.betaald_op) {
    return (
      <div style={{ maxWidth: 560, margin: '0 auto', padding: '40px 24px 60px' }}>
        <h1 style={{ fontSize: 26, margin: 0 }}>Deze factuur is er niet</h1>
        <p style={{ color: '#4A3624', fontSize: 17, lineHeight: 1.6 }}>
          We kunnen deze factuur niet vinden, of hij is nog niet gemaakt. Ben je ingelogd met het account van je
          praktijk? Kom je er niet uit, stuur dan een bericht via Hulp.
        </p>
      </div>
    );
  }

  const b = berekenBedragen(rij.bedrag_cent);
  const cel: React.CSSProperties = { padding: '10px 0', fontSize: 17, borderBottom: '1px solid #F3E4C8' };
  const celRechts: React.CSSProperties = { ...cel, textAlign: 'right', whiteSpace: 'nowrap' };

  return (
    <div style={{ maxWidth: 680, margin: '0 auto', padding: '32px 24px 60px' }}>
      <div className="bs-niet-afdrukken" style={{ marginBottom: 20 }}>
        <button
          onClick={() => window.print()}
          style={{
            fontFamily: 'inherit',
            fontWeight: 700,
            fontSize: 17,
            minHeight: 54,
            padding: '0 28px',
            borderRadius: 999,
            border: 'none',
            cursor: 'pointer',
            background: 'linear-gradient(135deg,#FFBE0A,#FF8601)',
            color: '#3A1E00',
          }}
        >
          Afdrukken of opslaan als pdf
        </button>
      </div>

      <div style={{ background: '#FFFFFF', border: '1px solid #F3E4C8', borderRadius: 20, padding: '32px 28px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap' }}>
          <img src="/logo.png" alt="Blijf Sterk" style={{ height: 48, width: 'auto' }} />
          <div style={{ textAlign: 'right', fontSize: 16, lineHeight: 1.55, color: '#4A3624' }}>
            {afzenderRegels().map((r) => (
              <div key={r}>{r}</div>
            ))}
          </div>
        </div>

        <h1 style={{ fontSize: 28, margin: '28px 0 4px' }}>Factuur {rij.factuurnummer}</h1>
        <p style={{ margin: 0, fontSize: 17, color: '#4A3624' }}>Factuurdatum: {factuurDatum(rij.betaald_op)}</p>

        <div style={{ marginTop: 22, fontSize: 17, lineHeight: 1.55 }}>
          <div style={{ fontWeight: 700 }}>Aan</div>
          <div>{partner?.naam || 'Partner'}</div>
          {partner?.plaats && <div>{partner.plaats}</div>}
          <div>Partnernummer {rij.partnernummer}</div>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 26 }}>
          <tbody>
            <tr>
              <td style={cel}>{rij.omschrijving}</td>
              <td style={celRechts}>{euro(b.exclCent)}</td>
            </tr>
            {b.btwPercentage > 0 && (
              <tr>
                <td style={cel}>Btw {b.btwPercentage}%</td>
                <td style={celRechts}>{euro(b.btwCent)}</td>
              </tr>
            )}
            <tr>
              <td style={{ ...cel, fontWeight: 800, borderBottom: 'none' }}>Totaal</td>
              <td style={{ ...celRechts, fontWeight: 800, borderBottom: 'none' }}>{euro(b.totaalCent)}</td>
            </tr>
          </tbody>
        </table>

        {b.btwPercentage === 0 && <p style={{ margin: '10px 0 0', fontSize: 16, color: '#4A3624' }}>{BTW_VRIJ_TEKST}</p>}

        <p style={{ margin: '22px 0 0', fontSize: 17, fontWeight: 700, color: '#2E7D32' }}>
          Betaald op {factuurDatum(rij.betaald_op)} via iDEAL. Je hoeft niets meer te doen.
        </p>
      </div>
    </div>
  );
}
