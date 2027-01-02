'use client';

import { useState } from 'react';
import type { CSSProperties, FormEvent } from 'react';
import Link from 'next/link';
import { VORMEN, ZOEKTIJD_WEKEN, type AanvraagVorm } from '@/lib/trainer-aanvragen';

const veld: CSSProperties = {
  fontFamily: 'inherit',
  marginTop: 8,
  padding: '0 16px',
  minHeight: 54,
  borderRadius: 14,
  border: '2px solid #E9D5B0',
  fontSize: 17,
  width: '100%',
  boxSizing: 'border-box',
  background: '#FFFFFF',
  color: '#2B1B0E',
};

const label: CSSProperties = { display: 'block', fontWeight: 700, fontSize: 16, marginTop: 20 };
const hulp: CSSProperties = { display: 'block', fontWeight: 400, fontSize: 15, color: '#6F5A48', marginTop: 2 };

export default function AanvraagFormulier() {
  const [mailVerstuurd, setMailVerstuurd] = useState(false);
  const [naam, setNaam] = useState('');
  const [plaats, setPlaats] = useState('');
  const [vorm, setVorm] = useState<AanvraagVorm>('weet_niet');
  const [wens, setWens] = useState('');
  const [email, setEmail] = useState('');
  const [telefoon, setTelefoon] = useState('');
  const [toestemming, setToestemming] = useState(false);
  // Onzichtbaar veld: een mens laat het leeg, een spamrobot vult het in.
  const [website, setWebsite] = useState('');
  const [bezig, setBezig] = useState(false);
  const [fout, setFout] = useState('');
  const [verstuurd, setVerstuurd] = useState(false);
  // Moment waarop het formulier verscheen. Een robot verstuurt binnen een tel; een mens niet.
  const [gestart] = useState(() => Date.now());

  const versturen = async (e: FormEvent) => {
    e.preventDefault();
    setFout('');
    if (!naam.trim() || !plaats.trim() || !email.trim()) {
      setFout('Vul je naam, je woonplaats en je e-mailadres in.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setFout('Dit e-mailadres klopt niet helemaal. Kijk het nog even na.');
      return;
    }
    if (!toestemming) {
      setFout('Zet een vinkje bij de toestemming. Zonder kunnen we niet voor je zoeken.');
      return;
    }
    setBezig(true);
    // De server slaat de aanvraag op en stuurt de bevestiging per mail.
    let gelukt = false;
    let melding = '';
    try {
      const res = await fetch('/api/trainer-aanvraag', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ naam, plaats, vorm, wens, email, telefoon, website, toestemming: true, duur: Date.now() - gestart }),
      });
      const data = await res.json().catch(() => ({}));
      gelukt = res.ok && data.ok === true;
      melding = data.fout || '';
      setMailVerstuurd(data.mail === true);
    } catch {
      gelukt = false;
    }
    setBezig(false);
    if (!gelukt) {
      setFout(melding || 'Het versturen lukte niet. Probeer het nog eens, of stuur een bericht via Hulp.');
      return;
    }
    setVerstuurd(true);
  };

  if (verstuurd) {
    return (
      <div
        role="status"
        style={{ background: '#FFFFFF', border: '2px solid #F3E4C8', borderRadius: 24, padding: '28px 24px' }}
      >
        <h2 style={{ fontSize: 24, margin: 0 }}>Je aanvraag is binnen. Dank je wel.</h2>
        <p style={{ color: '#4A3624', fontSize: 17, lineHeight: 1.65, margin: '12px 0 0' }}>
          {mailVerstuurd ? 'We hebben je een e-mail gestuurd met wat je hebt ingevuld. ' : ''}
          Wij gaan voor je zoeken. Je krijgt bericht per e-mail zodra we iets voor je hebben. We zoeken
          hooguit {ZOEKTIJD_WEKEN} weken.
        </p>
        <p style={{ color: '#4A3624', fontSize: 17, lineHeight: 1.65, margin: '12px 0 0' }}>
          Wil je vandaag al beginnen? Dat kan thuis.
        </p>
        <Link
          href="/oefeningen"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 56,
            padding: '0 30px',
            marginTop: 18,
            borderRadius: 999,
            fontWeight: 700,
            fontSize: 17,
            background: 'linear-gradient(135deg,#FFBE0A,#FF8601)',
            color: '#3A1E00',
            textDecoration: 'none',
          }}
        >
          Bekijk de oefeningen
        </Link>
      </div>
    );
  }

  return (
    <form
      onSubmit={versturen}
      noValidate
      style={{ background: '#FFFFFF', border: '2px solid #F3E4C8', borderRadius: 24, padding: '28px 24px' }}
    >
      <h2 style={{ fontSize: 24, margin: 0 }}>Vraag een trainer aan</h2>
      <p style={{ color: '#6F5A48', fontSize: 16, margin: '6px 0 0' }}>Het kost niets en je zit nergens aan vast.</p>

      <label style={label}>
        Je naam
        <input type="text" value={naam} onChange={(e) => setNaam(e.target.value)} autoComplete="name" maxLength={120} style={veld} />
      </label>

      <label style={label}>
        Je woonplaats
        <span style={hulp}>Dan zoeken we bij jou in de buurt.</span>
        <input type="text" value={plaats} onChange={(e) => setPlaats(e.target.value)} autoComplete="address-level2" maxLength={120} style={veld} />
      </label>

      <fieldset style={{ border: 'none', padding: 0, margin: '20px 0 0' }}>
        <legend style={{ fontWeight: 700, fontSize: 16, padding: 0 }}>Hoe wil je trainen?</legend>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10 }}>
          {VORMEN.map((v) => (
            <label
              key={v.waarde}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                minHeight: 54,
                padding: '0 16px',
                borderRadius: 14,
                border: vorm === v.waarde ? '2px solid #FF8601' : '2px solid #E9D5B0',
                background: vorm === v.waarde ? '#FFF8EE' : '#FFFFFF',
                fontSize: 17,
                cursor: 'pointer',
              }}
            >
              <input
                type="radio"
                name="vorm"
                value={v.waarde}
                checked={vorm === v.waarde}
                onChange={() => setVorm(v.waarde)}
                style={{ width: 22, height: 22, accentColor: '#E85D00' }}
              />
              {v.label}
            </label>
          ))}
        </div>
      </fieldset>

      <label style={label}>
        Wat wil je graag? (mag je leeg laten)
        <span style={hulp}>Bijvoorbeeld: makkelijker de trap op, of liever thuis dan in een zaal.</span>
        <textarea
          value={wens}
          onChange={(e) => setWens(e.target.value)}
          rows={4}
          maxLength={1500}
          style={{ ...veld, padding: '12px 16px', minHeight: 110, lineHeight: 1.5, resize: 'vertical' }}
        />
      </label>

      <label style={label}>
        Je e-mailadres
        <span style={hulp}>Hier sturen we de voorstellen naartoe.</span>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" maxLength={200} style={veld} />
      </label>

      <label style={label}>
        Je telefoonnummer (mag je leeg laten)
        <input type="tel" value={telefoon} onChange={(e) => setTelefoon(e.target.value)} autoComplete="tel" maxLength={40} style={veld} />
      </label>

      <div aria-hidden="true" style={{ position: 'absolute', left: -9999, width: 1, height: 1, overflow: 'hidden' }}>
        <label>
          Laat dit veld leeg
          <input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </label>
      </div>

      <label style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginTop: 22, fontSize: 16, lineHeight: 1.55, cursor: 'pointer' }}>
        <input
          type="checkbox"
          checked={toestemming}
          onChange={(e) => setToestemming(e.target.checked)}
          style={{ width: 24, height: 24, marginTop: 2, flexShrink: 0, accentColor: '#E85D00' }}
        />
        <span>
          Blijf Sterk mag mijn gegevens gebruiken om een trainer voor mij te zoeken. Een trainer krijgt mijn
          gegevens pas als ik hem of haar zelf kies. Zie de{' '}
          <Link href="/privacy" style={{ color: '#B34500', fontWeight: 700 }}>privacyverklaring</Link>.
        </span>
      </label>

      {fout && (
        <p role="alert" style={{ color: '#9E5A18', fontWeight: 700, fontSize: 16, margin: '16px 0 0' }}>
          {fout}
        </p>
      )}

      <button
        type="submit"
        disabled={bezig}
        style={{
          fontFamily: 'inherit',
          width: '100%',
          minHeight: 58,
          marginTop: 22,
          borderRadius: 999,
          border: 'none',
          fontWeight: 700,
          fontSize: 18,
          background: 'linear-gradient(135deg,#FFBE0A,#FF8601)',
          color: '#3A1E00',
          cursor: bezig ? 'wait' : 'pointer',
          opacity: bezig ? 0.7 : 1,
        }}
      >
        {bezig ? 'Bezig met versturen...' : 'Verstuur mijn aanvraag'}
      </button>
    </form>
  );
}
