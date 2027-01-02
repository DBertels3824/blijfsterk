'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { ADMIN_EMAIL } from '@/lib/admin';
import { isPartnerType, PARTNERTYPEN, PARTNERTYPEN_VOLGORDE, type PartnerType } from '@/lib/partnertypen';

type Aanmelding = {
  id: string;
  type: PartnerType;
  naam: string;
  email: string;
  telefoon: string | null;
  plaats: string | null;
  antwoorden: Record<string, string>;
  status: string;
  created_at: string;
  partnernummer: string | null;
  kvk_nummer: string | null;
  registratienummer: string | null;
  documenten: Record<string, string> | null;
  toetsing: string | null;
  trainer_id: string | null;
};

const DOC_LABELS: Record<string, string> = {
  vog: 'VOG',
  verzekering: 'Verzekering',
  ehbo: 'EHBO/BHV',
  diploma: 'Diploma',
};

// Korte naam van een vraag, uit lib/partnertypen.ts (per beroep kan dezelfde sleutel
// een andere vraag zijn).
function vraagLabel(type: string, sleutel: string): string {
  if (isPartnerType(type)) {
    const vraag = PARTNERTYPEN[type].vragen.find((q) => q.sleutel === sleutel);
    if (vraag) return vraag.kort;
  }
  if (sleutel === 'vog_in_aanvraag') return 'VOG in aanvraag';
  if (sleutel === 'akkoord_voorwaarden') return 'Akkoord voorwaarden en privacy';
  return sleutel;
}

// Maakt van een ingevuld webadres een veilige link. Alleen http en https; iets anders
// (bijvoorbeeld javascript:) wordt geen link.
function websiteLink(waarde: string): string | null {
  const ruw = waarde.trim();
  if (!ruw || /\s/.test(ruw)) return null;
  const metProtocol = /^https?:\/\//i.test(ruw) ? ruw : `https://${ruw}`;
  try {
    const url = new URL(metProtocol);
    return (url.protocol === 'https:' || url.protocol === 'http:') && url.hostname.includes('.') ? url.href : null;
  } catch {
    return null;
  }
}

function typeNaam(type: string): string {
  if (!isPartnerType(type)) return type;
  const naam = PARTNERTYPEN[type].beroep;
  return naam.charAt(0).toUpperCase() + naam.slice(1);
}

function toetsingWeergave(t: string | null) {
  if (t === 'compleet') return { achtergrond: '#EAF6E9', kleur: '#2E7D32', tekst: 'Toetsing compleet — automatisch geaccepteerd' };
  if (t && t.startsWith('compleet,')) {
    return { achtergrond: '#FFF1DC', kleur: '#9E5A18', tekst: `Toetsing compleet, nog niet toegelaten: ${t.replace('compleet, ', '')}` };
  }
  return { achtergrond: '#FDEDEA', kleur: '#B3261E', tekst: `Toetsing: ${t || 'onvolledig'}` };
}

const STATUSSEN = ['nieuw', 'in behandeling', 'geaccepteerd', 'afgewezen'];

const statusKleur: Record<string, string> = {
  nieuw: '#6F5A48',
  'in behandeling': '#E85D00',
  geaccepteerd: '#1E8A4C',
  afgewezen: '#B3261E',
};

export default function AanmeldingenAdmin() {
  const router = useRouter();
  const [toegestaan, setToegestaan] = useState<boolean | null>(null);
  const [aanmeldingen, setAanmeldingen] = useState<Aanmelding[]>([]);
  const [filter, setFilter] = useState<'alle' | PartnerType>('alle');
  const [laden, setLaden] = useState(true);

  useEffect(() => {
    const check = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push('/login'); return; }
      if (user.email !== ADMIN_EMAIL) { router.push('/dashboard'); return; }
      setToegestaan(true);

      const { data } = await supabase.from('trainer_aanmeldingen').select('*').order('created_at', { ascending: false });
      setAanmeldingen(data || []);
      setLaden(false);
    };
    check();
  }, [router]);

  const zetStatus = async (id: string, status: string) => {
    setAanmeldingen((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
    // Via de server: accepteren maakt de partner-rij aan, afwijzen haalt 'm uit de lijst.
    const { data: { session } } = await supabase.auth.getSession();
    const res = await fetch('/api/partner/accepteer', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session?.access_token || ''}` },
      body: JSON.stringify({ aanmeldingId: id, besluit: status }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.trainerId) {
      setAanmeldingen((prev) => prev.map((a) => (a.id === id ? { ...a, trainer_id: data.trainerId } : a)));
    }
  };

  // Documenten staan in een privé-opslag; we vragen een tijdelijke link (10 minuten).
  const openDocument = async (pad: string) => {
    const { data, error } = await supabase.storage.from('partner-documenten').createSignedUrl(pad, 600);
    if (error || !data?.signedUrl) {
      window.alert('Document kon niet geopend worden.');
      return;
    }
    window.open(data.signedUrl, '_blank', 'noopener');
  };

  if (toegestaan === null) return <p style={{ padding: 24 }}>Laden...</p>;
  if (!toegestaan) return null;

  const zichtbaar = aanmeldingen.filter((a) => filter === 'alle' || a.type === filter);

  return (
    <div style={{ maxWidth: 640, margin: '0 auto', padding: '24px 20px 60px' }}>
      <h1 style={{ fontSize: 26, margin: '0 0 6px' }}>Aanmeldingen</h1>
      <p style={{ color: '#6F5A48', margin: '0 0 20px' }}>Trainers, fysiotherapeuten, sportmasseurs, voedingsdeskundigen en sportscholen die zich hebben aangemeld als partner.</p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 24 }}>
        {(['alle', ...PARTNERTYPEN_VOLGORDE] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              fontFamily: 'inherit', fontWeight: 700, fontSize: 15, padding: '9px 16px', borderRadius: 999,
              cursor: 'pointer',
              border: filter === f ? 'none' : '2px solid #F3E4C8',
              background: filter === f ? 'linear-gradient(135deg,#FFBE0A,#FF8601)' : '#FFFFFF',
              color: filter === f ? '#3A1E00' : '#6F5A48',
            }}
          >
            {f === 'alle' ? 'Alle' : PARTNERTYPEN[f].meervoud}
          </button>
        ))}
      </div>

      {laden ? (
        <p style={{ color: '#6F5A48' }}>Laden...</p>
      ) : zichtbaar.length === 0 ? (
        <p style={{ color: '#6F5A48' }}>Nog geen aanmeldingen.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {zichtbaar.map((a) => (
            <div key={a.id} style={{ borderRadius: 20, border: '2px solid #F3E4C8', background: '#FFFFFF', padding: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 17 }}>
                    {a.partnernummer && (
                      <span style={{ fontFamily: 'monospace', fontWeight: 600, fontSize: 15, color: '#6F5A48', background: '#FFF8EE', border: '1px solid #F3E4C8', borderRadius: 6, padding: '2px 6px', marginRight: 8 }}>
                        {a.partnernummer}
                      </span>
                    )}
                    {a.naam}
                  </div>
                  <div style={{ color: '#6F5A48', fontSize: 15, marginTop: 2 }}>
                    {typeNaam(a.type)} &middot; {a.plaats || 'plaats onbekend'}
                    {a.kvk_nummer ? ` · KvK ${a.kvk_nummer}` : ' · geen KvK'}
                    {a.registratienummer ? ` · reg. ${a.registratienummer}` : ''}
                  </div>
                </div>
                <span style={{ fontSize: 15, fontWeight: 700, color: statusKleur[a.status] || '#6F5A48', whiteSpace: 'nowrap' }}>
                  {a.status}
                </span>
              </div>

              <div style={{ display: 'flex', gap: 10, marginTop: 10, flexWrap: 'wrap', fontSize: 15 }}>
                <a href={`mailto:${a.email}`} style={{ color: '#B34500', fontWeight: 700, textDecoration: 'none' }}>{a.email}</a>
                {a.telefoon && <span style={{ color: '#6F5A48' }}>{a.telefoon}</span>}
              </div>

              <div
                style={{
                  marginTop: 12, fontSize: 15, borderRadius: 12, padding: '8px 12px',
                  background: toetsingWeergave(a.toetsing).achtergrond,
                  color: toetsingWeergave(a.toetsing).kleur, fontWeight: 600,
                }}
              >
                {toetsingWeergave(a.toetsing).tekst}
                {a.trainer_id ? ' · partner-rij aangemaakt' : ''}
              </div>

              {a.documenten && Object.keys(a.documenten).length > 0 && (
                <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
                  {Object.entries(a.documenten).map(([sleutel, pad]) => (
                    <button
                      key={sleutel}
                      onClick={() => openDocument(pad)}
                      style={{ fontFamily: 'inherit', fontSize: 15, fontWeight: 700, padding: '6px 12px', borderRadius: 999, cursor: 'pointer', border: '2px solid #F3E4C8', background: '#FFF8EE', color: '#2B1B0E' }}
                    >
                      Bekijk {DOC_LABELS[sleutel] || sleutel}
                    </button>
                  ))}
                </div>
              )}

              <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {Object.entries(a.antwoorden || {}).map(([sleutel, waarde]) => (
                  <div key={sleutel} style={{ fontSize: 15, background: '#FFF8EE', borderRadius: 12, padding: '8px 12px' }}>
                    <span style={{ fontWeight: 700 }}>{vraagLabel(a.type, sleutel)}:</span>{' '}
                    {sleutel === 'website' && websiteLink(waarde) ? (
                      <a href={websiteLink(waarde)!} target="_blank" rel="noopener noreferrer" style={{ color: '#B34500', fontWeight: 700 }}>
                        {waarde} ↗
                      </a>
                    ) : (
                      waarde
                    )}
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 6, marginTop: 14, flexWrap: 'wrap' }}>
                {STATUSSEN.map((s) => (
                  <button
                    key={s}
                    onClick={() => zetStatus(a.id, s)}
                    style={{
                      fontFamily: 'inherit', fontSize: 15, fontWeight: 700, padding: '6px 12px', borderRadius: 999, cursor: 'pointer',
                      border: a.status === s ? 'none' : '2px solid #F3E4C8',
                      background: a.status === s ? '#2B1B0E' : '#FFFFFF',
                      color: a.status === s ? '#FFFFFF' : '#5A4636',
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
