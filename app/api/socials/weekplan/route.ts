import { NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { createClient } from '@supabase/supabase-js';
import { ADMIN_EMAIL } from '@/lib/admin';
import {
  DOELEN,
  FEITEN,
  PLEKKEN,
  UITSPRAKEN,
  WEEKMIX,
  medischRisico,
  type Plek,
  type SocialBericht,
} from '@/lib/feitenbank';

export const dynamic = 'force-dynamic';
export const maxDuration = 120;

// De weekplanner: maakt zeven berichten voor de socials, als voorstel voor Dirk.
//
// - Alleen de beheerder mag dit aanroepen (inlogbewijs verplicht).
// - De AI krijgt alleen de feitenbank. Er gaan geen gegevens van klanten of trainers mee.
// - De code bepaalt welke soort bericht op welke dag komt, controleert elk feit-nummer
//   en zet zelf de bron erbij. Wat niet klopt, wordt geweigerd.
// - Er wordt niets geplaatst en niets opgeslagen: Dirk keurt goed en plaatst zelf.

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const MAX_TEKST = 110;
const MAX_BIJSCHRIFT = 700;

const SYSTEEM = `Je schrijft berichten voor de socials van Blijf Sterk, als voorstel voor de eigenaar. Hij leest alles en beslist.

Wat Blijf Sterk is: een Nederlands platform dat mensen van 45 jaar en ouder helpt een trainer te vinden bij hen in de buurt, zodat ze sterk blijven. De klant vraagt een trainer aan, Blijf Sterk zoekt en controleert, de klant kiest uit hooguit drie.

Voor wie je schrijft: mensen vanaf 45 jaar die sterk willen blijven, en ook kinderen die iets zoeken voor hun vader of moeder. Vaak mensen met wat meer te besteden. De toon is verzorgd, rustig en volwassen. Korte zinnen, gewone woorden, je en jij. Geen uitroeptekens, geen emoji, geen hashtags, geen koopjes, geen Engels, geen jargon. De boodschap is kwaliteit, vertrouwen en zelf de regie houden. Nooit betuttelend, nooit angst aanjagen.

Harde regels:
- Doe geen medische belofte. Noem geen ziektes of aandoeningen. Zeg nooit dat trainen iets geneest of voorkomt.
- Gebruik voor een feit alleen een feit uit de feitenbank, en neem het nummer over in feit_id. Verzin nooit een cijfer of een bron. Bij elk ander bericht is feit_id null.
- Bedenk geen namen van trainers, klanten of plaatsen. Bij "trainer" en "filmpje" schrijf je wat de eigenaar zelf moet regelen in wat_dirk_doet.
- De tekst is wat op het plaatje komt: één of twee korte zinnen, hooguit ${MAX_TEKST} tekens.
- Schrijf per bericht drie bijschriften. Facebook: warm, aan de 45-plusser zelf. Instagram: kort en fris. LinkedIn: zakelijk en rustig, voor klanten met meer te besteden en voor trainers. Elk hooguit vier korte zinnen. Sluit alleen af met een verwijzing naar blijfsterk.nl als dat past.

Je krijgt de dagen van de week met per dag de soort bericht. Houd je daaraan: zelfde dagen, zelfde volgorde, zelfde soort.`;

const SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['berichten'],
  properties: {
    berichten: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['dag', 'tekst', 'feit_id', 'facebook', 'instagram', 'linkedin', 'wat_dirk_doet'],
        properties: {
          dag: { type: 'string' },
          tekst: { type: 'string' },
          feit_id: { type: ['string', 'null'] },
          facebook: { type: 'string' },
          instagram: { type: 'string' },
          linkedin: { type: 'string' },
          wat_dirk_doet: { type: ['string', 'null'] },
        },
      },
    },
  },
} as const;

const kort = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(req: Request) {
  // Alleen de beheerder.
  const token = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (!token) return NextResponse.json({ fout: 'Log eerst in.' }, { status: 401 });
  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data?.user) return NextResponse.json({ fout: 'Log eerst in.' }, { status: 401 });
  if (data.user.email !== ADMIN_EMAIL) return NextResponse.json({ fout: 'Dit mag alleen de beheerder.' }, { status: 403 });

  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const thema = kort(body.thema, 200);
  const alGebruikt = Array.isArray(body.alGebruikt)
    ? body.alGebruikt.filter((t): t is string => typeof t === 'string').slice(0, 40).map((t) => t.slice(0, MAX_TEKST))
    : [];

  const opdracht = {
    week: WEEKMIX,
    thema_van_de_week: thema || null,
    feitenbank: FEITEN.map((f) => ({ feit_id: f.id, tekst: f.tekst })),
    waar_mensen_het_voor_doen: DOELEN,
    goedgekeurde_uitspraken: UITSPRAKEN,
    al_eerder_gebruikt_dus_niet_herhalen: alGebruikt,
  };

  let ruw = '';
  try {
    const antwoord = await anthropic.beta.messages.create({
      model: 'claude-opus-5-6',
      max_tokens: 16000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: [{ model: 'claude-opus-4-8' }],
      output_config: { effort: 'medium', format: { type: 'json_schema', schema: SCHEMA } },
      system: SYSTEEM,
      messages: [{ role: 'user', content: JSON.stringify(opdracht) }],
    });
    if (antwoord.stop_reason === 'refusal') {
      return NextResponse.json({ fout: 'De AI wilde dit niet schrijven. Probeer het met een ander thema.' }, { status: 502 });
    }
    if (antwoord.stop_reason !== 'end_turn') {
      console.error('Weekplan: onverwacht einde:', antwoord.stop_reason);
      return NextResponse.json({ fout: 'Het weekplan kwam niet goed terug. Probeer het nog eens.' }, { status: 502 });
    }
    for (const blok of antwoord.content) if (blok.type === 'text') ruw += blok.text;
  } catch (fout) {
    if (fout instanceof Anthropic.AuthenticationError) {
      return NextResponse.json({ fout: 'De sleutel voor de AI ontbreekt of klopt niet.' }, { status: 500 });
    }
    if (fout instanceof Anthropic.RateLimitError) {
      return NextResponse.json({ fout: 'De AI is nu te druk. Probeer het over een minuut nog eens.' }, { status: 429 });
    }
    if (fout instanceof Anthropic.APIError) {
      console.error('Weekplan: fout van de AI:', fout.status, fout.message);
      return NextResponse.json({ fout: 'De AI gaf een fout. Probeer het nog eens.' }, { status: 502 });
    }
    console.error('Weekplan mislukt:', fout);
    return NextResponse.json({ fout: 'Het weekplan maken lukte niet.' }, { status: 500 });
  }

  let geparsed: { berichten?: unknown };
  try {
    geparsed = JSON.parse(ruw);
  } catch {
    return NextResponse.json({ fout: 'Het weekplan kwam niet goed terug. Probeer het nog eens.' }, { status: 502 });
  }
  const lijst = Array.isArray(geparsed.berichten) ? (geparsed.berichten as Record<string, unknown>[]) : [];

  // De code stuurt: per dag uit de vaste mix zoeken we het bericht van de AI erbij.
  const berichten: SocialBericht[] = [];
  const geweigerd: string[] = [];
  for (const slot of WEEKMIX) {
    const b = lijst.find((x) => typeof x?.dag === 'string' && x.dag.trim().toLowerCase() === slot.dag.toLowerCase());
    const tekst = kort(b?.tekst, MAX_TEKST);
    if (!b || !tekst) {
      geweigerd.push(`${slot.dag}: geen bruikbaar bericht.`);
      continue;
    }

    // Een feit mag alleen uit de feitenbank komen. De bron komt uit de code.
    let feitId: string | null = null;
    let bron: string | null = null;
    if (slot.soort === 'feit') {
      const feit = FEITEN.find((f) => f.id === b.feit_id);
      if (!feit) {
        geweigerd.push(`${slot.dag}: het feit stond niet in de feitenbank.`);
        continue;
      }
      feitId = feit.id;
      bron = feit.bron === 'Blijf Sterk' ? null : `Bron: ${feit.bron}`;
    }

    const bijschrift = {} as Record<Plek, string>;
    for (const plek of PLEKKEN) bijschrift[plek] = kort(b[plek], MAX_BIJSCHRIFT);

    // Een cijfer buiten een feit uit de feitenbank is verdacht: dat kan verzonnen zijn.
    const alles = [tekst, ...PLEKKEN.map((p) => bijschrift[p])].join(' ');
    let letOp = medischRisico(alles);
    // Elk getal moet letterlijk in het gekozen feit staan. Anders kan het verzonnen of verdraaid zijn.
    const toegestaan: string[] = (feitId ? FEITEN.find((f) => f.id === feitId)?.tekst || '' : '').match(/\d+/g) || [];
    const vreemd = (alles.match(/\d+/g) || []).filter((g) => !toegestaan.includes(g));
    if (!letOp && vreemd.length > 0) {
      letOp = `Hier staat een getal (${vreemd[0]}) dat niet uit de feitenbank komt. Controleer of het klopt.`;
    }

    berichten.push({
      dag: slot.dag,
      soort: slot.soort,
      tekst,
      feitId,
      bron,
      bijschrift,
      watDirkDoet: kort(b.wat_dirk_doet, 300) || null,
      letOp,
    });
  }

  return NextResponse.json({ ok: true, berichten, geweigerd });
}
