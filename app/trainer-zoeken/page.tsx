import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import AanvraagFormulier from './AanvraagFormulier';
import { MAX_VOORSTELLEN, ZOEKTIJD_WEKEN } from '@/lib/trainer-aanvragen';

// "Zoek een trainer": de bezoeker vraagt een trainer aan, zonder account.
// Dirk leest elke aanvraag zelf. Er gaat niets automatisch naar een trainer.

export const metadata: Metadata = {
  title: 'Zoek een trainer bij jou in de buurt | Blijf Sterk',
  description:
    'Vertel waar je woont en wat je wilt. Wij zoeken een trainer bij jou in de buurt die past bij 55-plussers. Alleen of in een kleine groep. Aanvragen kost niets.',
};

const stap: CSSProperties = {
  background: '#FFFFFF',
  border: '1px solid #F3E4C8',
  borderRadius: 24,
  padding: '24px 22px',
};

const stapNummer: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 44,
  height: 44,
  borderRadius: 999,
  background: 'linear-gradient(135deg,#FFBE0A,#FF8601)',
  color: '#3A1E00',
  fontWeight: 800,
  fontSize: 19,
};

const stapTekst: CSSProperties = { color: '#4A3624', fontSize: 16, lineHeight: 1.65, margin: '8px 0 0' };

const STAPPEN = [
  {
    kop: 'Jij vertelt wat je zoekt',
    tekst: 'Je woonplaats, of je alleen wilt trainen of in een groepje, en wat je graag wilt bereiken. Dat is alles.',
  },
  {
    kop: 'Wij zoeken voor je',
    tekst: `Dirk leest je aanvraag zelf. Wij zoeken trainers bij jou in de buurt en vragen na wie ze zijn. We zoeken hooguit ${ZOEKTIJD_WEKEN} weken.`,
  },
  {
    kop: 'Jij kiest',
    tekst: `Je krijgt hooguit ${MAX_VOORSTELLEN} trainers te zien. Jij kiest met wie je wilt kennismaken. Pas dan krijgt die trainer jouw gegevens.`,
  },
];

export default function TrainerZoeken() {
  return (
    <div>
      <section style={{ maxWidth: 760, margin: '0 auto', padding: '44px 24px 8px', textAlign: 'center' }}>
        <p style={{ margin: 0, fontWeight: 700, fontSize: 16, color: '#B34500' }}>Zoek een trainer</p>
        <h1 style={{ fontSize: 'clamp(30px, 5vw, 44px)', lineHeight: 1.12, margin: '10px 0 0', fontWeight: 800 }}>
          Iemand die naast je staat. En zegt: dat kun jij.
        </h1>
        <p style={{ fontSize: 18, color: '#4A3624', margin: '18px auto 0', maxWidth: 580, lineHeight: 1.6 }}>
          Een trainer kijkt mee, past de oefening aan jou aan en zorgt dat je blijft komen. Wij zoeken er een bij
          jou in de buurt. Jij hoeft alleen te zeggen wat je wilt.
        </p>
      </section>

      <section style={{ maxWidth: 1140, margin: '0 auto', padding: '32px 24px 8px' }}>
        <h2 style={{ fontSize: 24, margin: '0 0 16px', textAlign: 'center' }}>Zo werkt het</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 18 }}>
          {STAPPEN.map((s, i) => (
            <div key={s.kop} style={stap}>
              <span style={stapNummer} aria-hidden="true">{i + 1}</span>
              <h3 style={{ fontSize: 20, margin: '14px 0 0' }}>{s.kop}</h3>
              <p style={stapTekst}>{s.tekst}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="aanvragen" style={{ maxWidth: 620, margin: '0 auto', padding: '36px 24px 24px' }}>
        <AanvraagFormulier />
      </section>

      <section style={{ maxWidth: 620, margin: '0 auto', padding: '8px 24px 64px' }}>
        <h2 style={{ fontSize: 22, margin: '0 0 6px' }}>Goed om te weten</h2>
        <ul style={{ margin: 0, paddingLeft: 22, color: '#4A3624', fontSize: 16, lineHeight: 1.7 }}>
          <li>Aanvragen kost je niets en je zit nergens aan vast.</li>
          <li>Wat een trainer rekent, zie je bij de voorstellen. Dat spreek je daarna samen af.</li>
          <li>Je krijgt van ons bericht per e-mail, bij elke stap.</li>
          <li>
            Vinden we binnen {ZOEKTIJD_WEKEN} weken niemand die past, dan zeggen we dat eerlijk.
          </li>
          <li>Heb je klachten of twijfel je? Overleg dan eerst met je huisarts of fysiotherapeut.</li>
        </ul>
      </section>
    </div>
  );
}
