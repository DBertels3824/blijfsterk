import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import AanvraagFormulier from './AanvraagFormulier';
import { MAX_VOORSTELLEN, ZOEKTIJD_WEKEN } from '@/lib/trainer-aanvragen';

// "Vind een trainer": de bezoeker vraagt een trainer aan, zonder account.
// Dirk leest elke aanvraag zelf. Er gaat niets automatisch naar een trainer.

export const metadata: Metadata = {
  title: 'Vind een trainer bij jou in de buurt | Blijf Sterk',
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
    tekst: `Wij zoeken trainers bij jou in de buurt. Elke trainer controleren wij zelf: eerst een Verklaring Omtrent het Gedrag (VOG), een verzekering en een diploma. We zoeken hooguit ${ZOEKTIJD_WEKEN} weken.`,
    link: { href: '#veilig', label: 'Zo controleren wij een trainer ↓' },
  },
  {
    kop: 'Jij kiest',
    tekst: `Je krijgt hooguit ${MAX_VOORSTELLEN} trainers te zien. Jij kiest met wie je wilt kennismaken. Pas dan krijgt die trainer jouw gegevens.`,
  },
];

// Wat wij van een trainer vragen voordat we hem of haar voorstellen.
// Alleen wat echt gevraagd wordt (zie lib/partnertypen.ts). Geen sterren of cijfers:
// beoordelingen bestaan nog niet.
const CONTROLES = [
  'Een Verklaring Omtrent het Gedrag (VOG), niet ouder dan twee jaar.',
  'Een aansprakelijkheidsverzekering.',
  'Een diploma of registratie in het vak.',
  'Een EHBO-, BHV- of reanimatiecertificaat.',
  'Een inschrijving bij de Kamer van Koophandel.',
  'Een kleine betaling via de bank, voordat de trainer jouw gegevens krijgt. Zo weten we dat er een echt mens met een eigen bankrekening achter zit.',
];

export default function TrainerZoeken() {
  return (
    <div>
      <section style={{ maxWidth: 760, margin: '0 auto', padding: '44px 24px 8px', textAlign: 'center' }}>
        <p style={{ margin: 0, fontWeight: 700, fontSize: 16, color: '#B34500' }}>Vind een trainer</p>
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
              {'link' in s && s.link && (
                <a href={s.link.href} style={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, marginTop: 4, fontWeight: 700, fontSize: 16, color: '#B34500' }}>
                  {s.link.label}
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Wat kost een trainer? Richtprijzen (bronnen: Trustoo, Coachway, Knab; opgezocht 31 dec 2026).
          Het bedrag voor een groepje is een voorbeeld, geen marktcijfer. De zin over rechten laten nalopen door de jurist. */}
      <section id="kosten" style={{ maxWidth: 620, margin: '0 auto', padding: '36px 24px 0', scrollMarginTop: 90 }}>
        <div style={{ background: '#FFFFFF', border: '1px solid #F3E4C8', borderRadius: 24, padding: '24px 22px' }}>
          <h2 style={{ fontSize: 24, margin: 0 }}>Wat kost een trainer?</h2>
          <p style={{ margin: '12px 0 0', fontSize: 17, lineHeight: 1.6, color: '#2B1B0E' }}>
            Dat verschilt per trainer en per plaats. Reken voor een uur alleen met een trainer op ongeveer{' '}
            <strong>€ 40 tot € 90</strong>. Train je met een paar anderen, dan deel je de kosten: vaak rond{' '}
            <strong>€ 25 per persoon</strong>.
          </p>
          <p style={{ margin: '12px 0 0', fontSize: 17, lineHeight: 1.6, color: '#2B1B0E' }}>
            Samen trainen is niet alleen goedkoper. Het is ook gezelliger, en je slaat minder snel een keer over.
          </p>
          <p style={{ margin: '12px 0 0', fontSize: 16, lineHeight: 1.55, color: '#6F5A48' }}>
            Dit zijn richtprijzen. Je kunt er geen rechten aan ontlenen. Elke trainer bepaalt zelf zijn prijs;
            die bespreek je bij de kennismaking.
          </p>
        </div>
      </section>

      <section id="aanvragen" style={{ maxWidth: 620, margin: '0 auto', padding: '36px 24px 24px' }}>
        <AanvraagFormulier />
        <p style={{ margin: '14px 0 0', fontSize: 16, textAlign: 'center' }}>
          <a href="#veilig" style={{ color: '#B34500', fontWeight: 700, display: 'inline-flex', alignItems: 'center', minHeight: 44 }}>
            Lees hoe wij trainers controleren ↓
          </a>
        </p>
      </section>

      <section id="veilig" style={{ maxWidth: 620, margin: '0 auto', padding: '8px 24px 28px', scrollMarginTop: 90 }}>
        <div style={{ background: '#FFFFFF', border: '1px solid #F3E4C8', borderRadius: 24, padding: '26px 24px' }}>
          <h2 style={{ fontSize: 24, margin: 0 }}>Zo letten wij op wie je ontmoet</h2>
          <p style={{ color: '#4A3624', fontSize: 17, lineHeight: 1.65, margin: '10px 0 0' }}>
            Je laat iemand dichtbij komen. Daarom vragen wij elke trainer eerst om bewijs. Dirk kijkt elke
            aanmelding zelf na.
          </p>
          <ul style={{ listStyle: 'disc', margin: '12px 0 0', paddingLeft: 22, color: '#2B1B0E', fontSize: 16.5, lineHeight: 1.65 }}>
            {CONTROLES.map((c) => (
              <li key={c} style={{ marginTop: 6 }}>{c}</li>
            ))}
          </ul>
          <p style={{ color: '#4A3624', fontSize: 17, lineHeight: 1.65, margin: '14px 0 0' }}>
            Na twee weken vragen wij jou hoe het gaat. Horen wij klachten over een trainer, dan stellen wij
            die niet meer voor.
          </p>

          <h3 style={{ fontSize: 20, margin: '22px 0 0' }}>Wat wij niet kunnen beloven</h3>
          <p style={{ color: '#4A3624', fontSize: 17, lineHeight: 1.65, margin: '8px 0 0' }}>
            Wij doen ons best, maar wij kunnen niet voor een trainer instaan. De afspraken over de training,
            de prijs en de plek maak je zelf met de trainer. Blijf Sterk brengt jullie met elkaar in contact
            en is geen partij bij die afspraken.
          </p>
          <p style={{ color: '#4A3624', fontSize: 17, lineHeight: 1.65, margin: '10px 0 0' }}>
            Voelt iets niet goed? Stop dan, en laat het ons weten via{' '}
            <a href="/hulp" style={{ color: '#B34500', fontWeight: 700 }}>Hulp</a>.
          </p>
        </div>
      </section>

      <section style={{ maxWidth: 620, margin: '0 auto', padding: '8px 24px 64px' }}>
        <h2 style={{ fontSize: 22, margin: '0 0 6px' }}>Goed om te weten</h2>
        <ul style={{ listStyle: 'disc', margin: 0, paddingLeft: 22, color: '#4A3624', fontSize: 16, lineHeight: 1.7 }}>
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
