import type { SupabaseClient } from '@supabase/supabase-js';
import { SITE_URL, stuurMail } from '@/lib/email';
import { factuurTekst, ontbrekendeFactuurGegevens } from '@/lib/factuur';

// Maakt de factuur bij een betaalde betaling en mailt hem naar de partner.
// Alleen op de server aanroepen, met de service-client.
//
// Regels:
//  - Alleen bij status "betaald". Kwijtgescholden ("gratis") krijgt geen factuur.
//  - Geen factuur zolang de bedrijfsgegevens van Blijf Sterk niet compleet zijn.
//  - Het factuurnummer komt uit de database (geef_factuurnummer): doorlopend per jaar,
//    zonder gaten, en een betaling krijgt nooit een tweede nummer.
//  - Eén keer versturen. Opnieuw sturen kan alleen als de beheerder daarom vraagt.
// Gooit nooit een fout: de betaling zelf mag hier niet op stuklopen.

export type FactuurResultaat = {
  ok: boolean;
  factuurnummer?: string;
  melding: string;
};

export async function maakEnStuurFactuur(
  service: SupabaseClient,
  betalingId: string,
  opties: { opnieuw?: boolean } = {},
): Promise<FactuurResultaat> {
  try {
    const { data: betaling } = await service
      .from('betalingen')
      .select('id, partnernummer, trainer_id, omschrijving, bedrag_cent, status, betaald_op, factuurnummer, factuur_verstuurd_op')
      .eq('id', betalingId)
      .maybeSingle();
    if (!betaling) return { ok: false, melding: 'Betaling niet gevonden.' };
    if (betaling.status !== 'betaald') return { ok: false, melding: 'Alleen een betaalde betaling krijgt een factuur.' };
    if (betaling.factuur_verstuurd_op && !opties.opnieuw) {
      return { ok: true, factuurnummer: betaling.factuurnummer || undefined, melding: 'De factuur was al verstuurd.' };
    }

    const mist = ontbrekendeFactuurGegevens();
    if (mist.length) {
      return { ok: false, melding: `Nog geen factuur: vul eerst in lib/juridisch.ts in: ${mist.join(', ')}.` };
    }

    const { data: partner } = betaling.trainer_id
      ? await service.from('trainers').select('naam, plaats, email').eq('id', betaling.trainer_id).maybeSingle()
      : { data: null };
    if (!partner?.email) return { ok: false, melding: 'Deze partner heeft geen e-mailadres.' };

    const { data: nummer, error: nummerFout } = await service.rpc('geef_factuurnummer', { p_betaling: betaling.id });
    if (nummerFout || !nummer) {
      console.error('Factuurnummer ophalen mislukt:', nummerFout?.message);
      return { ok: false, melding: 'Het factuurnummer kon niet worden gemaakt.' };
    }
    const factuurnummer = nummer as string;

    const tekst = factuurTekst(
      {
        factuurnummer,
        factuurdatum: betaling.betaald_op || new Date().toISOString(),
        omschrijving: betaling.omschrijving,
        bedragCent: betaling.bedrag_cent,
        partnerNaam: partner.naam,
        partnerPlaats: partner.plaats,
        partnernummer: betaling.partnernummer,
      },
      `${SITE_URL}/factuur/${betaling.id}`,
    );

    const mail = await stuurMail(service, {
      aan: partner.email,
      onderwerp: `Factuur ${factuurnummer} van Blijf Sterk`,
      tekst,
      soort: 'melding',
    });
    if (!mail.ok) {
      return { ok: false, factuurnummer, melding: `Factuur ${factuurnummer} is gemaakt, maar niet verstuurd: ${mail.fout || 'onbekende fout'}` };
    }

    const { data: bijgewerkt } = await service
      .from('betalingen')
      .update({ factuur_verstuurd_op: new Date().toISOString() })
      .eq('id', betaling.id)
      .select('id');
    if (!bijgewerkt || bijgewerkt.length === 0) console.error('Verzenddatum factuur opslaan mislukt voor', betaling.id);

    return { ok: true, factuurnummer, melding: `Factuur ${factuurnummer} is verstuurd naar ${partner.email}.` };
  } catch (fout) {
    console.error('Factuur maken mislukt:', fout);
    return { ok: false, melding: 'De factuur maken is niet gelukt.' };
  }
}
