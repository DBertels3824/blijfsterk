import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { SITE_URL, emailGeldig, stuurMail } from '@/lib/email';
import { POSTVAK_EMAIL } from '@/lib/admin';
import {
  MAX_AANVRAGEN_PER_DAG,
  MAX_AANVRAGEN_PER_UUR,
  TE_DRUK_MELDING,
  TE_SNEL_MELDING,
  TE_VAAK_MELDING,
  ipHash,
  teSnelIngevuld,
} from '@/lib/bezoeker-rem';
import { VORMEN, bevestigingOnderwerp, bevestigingTekst, type AanvraagVorm } from '@/lib/trainer-aanvragen';

export const dynamic = 'force-dynamic';

// Een bezoeker vraagt een trainer aan (formulier op /trainer-zoeken, zonder account).
// 1. De aanvraag wordt opgeslagen met de serversleutel. Bezoekers mogen niet meer
//    rechtstreeks in de tabel schrijven (sql/robot-bescherming.sql): alles loopt via
//    deze route, zodat de controles tegen robots niet te omzeilen zijn.
//    Lokaal ontbreekt de serversleutel: daar werkt het formulier dus niet.
// 2. Daarna gaat er een bevestiging per mail naar de bezoeker, met alles wat is ingevuld.
//    Lukt de mail niet (bijvoorbeeld omdat de maildienst nog niet is ingesteld), dan is
//    de aanvraag toch binnen. Dirk kan de bevestiging dan zelf sturen vanaf de beheerpagina.

const tekst = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;

  // Lokveld voor robots: een mens ziet dit veld niet. Ingevuld = stil negeren.
  if (tekst(body.website, 200)) return NextResponse.json({ ok: true, mail: false });

  const naam = tekst(body.naam, 120);
  const plaats = tekst(body.plaats, 120);
  const email = tekst(body.email, 200).toLowerCase();
  const wens = tekst(body.wens, 1500);
  const telefoon = tekst(body.telefoon, 40);
  const vorm = (VORMEN.some((v) => v.waarde === body.vorm) ? body.vorm : 'weet_niet') as AanvraagVorm;

  if (!naam || !plaats || !email) {
    return NextResponse.json({ fout: 'Vul je naam, je woonplaats en je e-mailadres in.' }, { status: 400 });
  }
  if (!emailGeldig(email)) {
    return NextResponse.json({ fout: 'Dit e-mailadres klopt niet helemaal. Kijk het nog even na.' }, { status: 400 });
  }
  if (body.toestemming !== true) {
    return NextResponse.json({ fout: 'Zet een vinkje bij de toestemming. Zonder kunnen we niet voor je zoeken.' }, { status: 400 });
  }

  if (teSnelIngevuld(body.duur)) {
    return NextResponse.json({ fout: TE_SNEL_MELDING }, { status: 429 });
  }

  const sleutel = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!sleutel) {
    return NextResponse.json({ fout: 'Het formulier werkt alleen op de echte site, niet op de proefserver.' }, { status: 503 });
  }
  const service = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, sleutel, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  // Rem per bezoeker en een noodrem op het totaal.
  const hash = ipHash(req);
  const uurGeleden = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const dagGeleden = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const [perBezoeker, perDag] = await Promise.all([
    service.from('trainer_aanvragen').select('*', { count: 'exact', head: true }).eq('ip_hash', hash).gte('created_at', uurGeleden),
    service.from('trainer_aanvragen').select('*', { count: 'exact', head: true }).gte('created_at', dagGeleden),
  ]);
  if (perBezoeker.error || perDag.error) {
    console.error('Trainer-aanvraag: limiet controleren mislukt:', perBezoeker.error?.message || perDag.error?.message);
    return NextResponse.json({ fout: 'Het versturen lukte niet. Probeer het nog eens.' }, { status: 500 });
  }
  if ((perBezoeker.count || 0) >= MAX_AANVRAGEN_PER_UUR) {
    return NextResponse.json({ fout: TE_VAAK_MELDING }, { status: 429 });
  }
  if ((perDag.count || 0) >= MAX_AANVRAGEN_PER_DAG) {
    console.error('Trainer-aanvraag: noodrem per dag bereikt.');
    return NextResponse.json({ fout: TE_DRUK_MELDING }, { status: 429 });
  }

  const { error } = await service.from('trainer_aanvragen').insert({
    ip_hash: hash,
    naam,
    plaats,
    vorm,
    wens: wens || null,
    email,
    telefoon: telefoon || null,
    toestemming: true,
  });
  if (error) {
    console.error('Trainer-aanvraag opslaan mislukt:', error.message);
    return NextResponse.json({ fout: 'Het versturen lukte niet. Probeer het nog eens.' }, { status: 500 });
  }

  // De bevestiging.
  let mail = false;
  {
    try {
      // Rem tegen misbruik: hooguit 2 bevestigingen per adres per dag. Anders kan iemand
      // via dit formulier een ander bestoken met mail.
      const sinds = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
      const { count } = await service
        .from('email_log')
        .select('*', { count: 'exact', head: true })
        .eq('richting', 'uit')
        .eq('adres', email)
        .eq('onderwerp', bevestigingOnderwerp())
        .gte('created_at', sinds);
      if ((count || 0) < 2) {
        const uitkomst = await stuurMail(service, {
          aan: email,
          onderwerp: bevestigingOnderwerp(),
          tekst: bevestigingTekst({ naam, plaats, vorm, wens: wens || null, email, telefoon: telefoon || null }, SITE_URL),
          soort: 'melding',
          kopieAan: POSTVAK_EMAIL,
        });
        mail = uitkomst.ok;
      }
    } catch (fout) {
      console.error('Bevestiging van de aanvraag versturen mislukt:', fout);
    }
  }

  return NextResponse.json({ ok: true, mail });
}
