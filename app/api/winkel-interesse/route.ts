import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { emailGeldig } from '@/lib/email';
import {
  MAX_INTERESSE_PER_ADRES,
  MAX_INTERESSE_PER_DAG,
  TE_DRUK_MELDING,
  TE_SNEL_MELDING,
  TE_VAAK_MELDING,
  teSnelIngevuld,
} from '@/lib/bezoeker-rem';

export const dynamic = 'force-dynamic';

// Een bezoeker laat in de winkel weten dat hij interesse heeft in een pakket.
// Bezoekers mogen niet meer rechtstreeks in de tabel schrijven
// (sql/robot-bescherming.sql): alles loopt via deze route, met controles tegen robots.
// Lokaal ontbreekt de serversleutel: daar werkt het formulier dus niet.

const tekst = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;

  // Lokveld voor robots: een mens ziet dit veld niet. Ingevuld = stil negeren.
  if (tekst(body.website, 200)) return NextResponse.json({ ok: true });

  const naam = tekst(body.naam, 120);
  const email = tekst(body.email, 200).toLowerCase();
  const product = tekst(body.product, 120);

  if (!naam || !email || !product) {
    return NextResponse.json({ fout: 'Vul je naam en e-mailadres in.' }, { status: 400 });
  }
  if (!emailGeldig(email)) {
    return NextResponse.json({ fout: 'Dit e-mailadres klopt niet helemaal. Kijk het nog even na.' }, { status: 400 });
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

  const dagGeleden = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const [perAdres, perDag] = await Promise.all([
    service.from('product_interesse').select('*', { count: 'exact', head: true }).eq('email', email).gte('created_at', dagGeleden),
    service.from('product_interesse').select('*', { count: 'exact', head: true }).gte('created_at', dagGeleden),
  ]);
  if (perAdres.error || perDag.error) {
    console.error('Winkel-interesse: limiet controleren mislukt:', perAdres.error?.message || perDag.error?.message);
    return NextResponse.json({ fout: 'Er ging iets mis. Probeer het nog eens.' }, { status: 500 });
  }
  if ((perAdres.count || 0) >= MAX_INTERESSE_PER_ADRES) {
    return NextResponse.json({ fout: TE_VAAK_MELDING }, { status: 429 });
  }
  if ((perDag.count || 0) >= MAX_INTERESSE_PER_DAG) {
    console.error('Winkel-interesse: noodrem per dag bereikt.');
    return NextResponse.json({ fout: TE_DRUK_MELDING }, { status: 429 });
  }

  const { error } = await service.from('product_interesse').insert({ naam, email, product });
  if (error) {
    console.error('Winkel-interesse opslaan mislukt:', error.message);
    return NextResponse.json({ fout: 'Er ging iets mis. Probeer het nog eens.' }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
