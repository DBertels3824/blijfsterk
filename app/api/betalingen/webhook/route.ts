import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { haalBetaling, naarOnzeStatus, isMollieIngesteld } from '@/lib/mollie';
import { openGesprek } from '@/lib/gesprekken';
import { INSCHRIJFGELD_SOORT, maakZichtbaar } from '@/lib/partners';
import { maakEnStuurFactuur } from '@/lib/factuur-versturen';

export const dynamic = 'force-dynamic';

// Mollie roept dit aan zodra een betaling van status verandert (betaald, mislukt, ...).
// Mollie stuurt alleen het id mee; wij halen de echte status zelf op bij Mollie.
// Zo kan niemand een betaling "op betaald zetten" door zelf dit adres aan te roepen.
export async function POST(req: Request) {
  if (!isMollieIngesteld()) return NextResponse.json({ ok: false }, { status: 503 });

  let mollieId = '';
  const type = req.headers.get('content-type') || '';
  if (type.includes('application/json')) {
    mollieId = (await req.json().catch(() => ({}))).id || '';
  } else {
    const form = await req.formData().catch(() => null);
    mollieId = (form?.get('id') as string) || '';
  }
  if (!mollieId) return NextResponse.json({ ok: false }, { status: 400 });

  try {
    const betaling = await haalBetaling(mollieId);
    const status = naarOnzeStatus(betaling.status);

    const service = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
    const { data: rij } = await service
      .from('betalingen')
      .update({
        status,
        betaald_op: status === 'betaald' ? betaling.paidAt || new Date().toISOString() : null,
        bijgewerkt_op: new Date().toISOString(),
      })
      .eq('mollie_id', mollieId)
      .select('id, gesprek_id, soort, trainer_id')
      .maybeSingle();

    // Matchvergoeding betaald → het gesprek tussen gebruiker en trainer gaat open.
    if (status === 'betaald' && rij?.gesprek_id) {
      await openGesprek(service, rij.gesprek_id);
    }

    // Inschrijfgeld betaald → de partner wordt zichtbaar voor gebruikers.
    if (status === 'betaald' && rij?.soort === INSCHRIJFGELD_SOORT && rij.trainer_id) {
      await maakZichtbaar(service, rij.trainer_id);
    }

    // Betaald → de partner krijgt een factuur per mail. Lukt dat niet (bijvoorbeeld omdat de
    // maildienst of de bedrijfsgegevens nog niet zijn ingesteld), dan blijft de betaling gewoon
    // staan; de beheerder kan de factuur later sturen vanaf /admin/betalingen.
    if (status === 'betaald' && rij?.id) {
      const factuur = await maakEnStuurFactuur(service, rij.id);
      if (!factuur.ok) console.error('Factuur na betaling niet verstuurd:', factuur.melding);
    }

    return NextResponse.json({ ok: true });
  } catch (fout: unknown) {
    console.error('Webhook Mollie mislukt:', fout);
    // 200 teruggeven zou Mollie laten denken dat het gelukt is; 500 laat 'm het later opnieuw proberen.
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
