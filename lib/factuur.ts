import { BTW_PERCENTAGE, ONDERNEMING } from '@/lib/juridisch';

// De factuur die een partner krijgt na een betaling aan Blijf Sterk.
// Dit bestand rekent en maakt tekst; het verstuurt niets (dat doet
// lib/factuur-versturen.ts, alleen op de server). Daardoor kan de
// factuurpagina in de browser dezelfde berekening gebruiken.

export type FactuurRegel = {
  factuurnummer: string;
  factuurdatum: string; // ISO-datum van de betaling
  omschrijving: string;
  bedragCent: number; // wat de partner betaald heeft, inclusief btw
  partnerNaam: string;
  partnerPlaats: string | null;
  partnernummer: string;
};

export type FactuurBedragen = {
  exclCent: number;
  btwCent: number;
  totaalCent: number;
  btwPercentage: number; // 0 bij vrijstelling
};

// Welke bedrijfsgegevens ontbreken nog om een geldige factuur te maken?
// Een lege lijst betekent: compleet.
export function ontbrekendeFactuurGegevens(): string[] {
  const mist: string[] = [];
  if (!ONDERNEMING.kvk.trim()) mist.push('KvK-nummer');
  if (!ONDERNEMING.adres.trim()) mist.push('adres');
  if (!ONDERNEMING.btwVrijgesteld && !ONDERNEMING.btwNummer.trim()) mist.push('btw-nummer');
  return mist;
}

// Het betaalde bedrag is inclusief btw. We rekenen terug naar het bedrag zonder btw.
// De btw is het verschil, zodat excl + btw altijd precies het totaal is.
export function berekenBedragen(totaalCent: number): FactuurBedragen {
  if (ONDERNEMING.btwVrijgesteld) {
    return { exclCent: totaalCent, btwCent: 0, totaalCent, btwPercentage: 0 };
  }
  const exclCent = Math.round(totaalCent / (1 + BTW_PERCENTAGE / 100));
  return { exclCent, btwCent: totaalCent - exclCent, totaalCent, btwPercentage: BTW_PERCENTAGE };
}

export const euro = (cent: number) => `€ ${(cent / 100).toFixed(2).replace('.', ',')}`;

export const factuurDatum = (iso: string) =>
  new Date(iso).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Amsterdam' });

// De regels met de gegevens van Blijf Sterk, zoals ze op de factuur staan.
export function afzenderRegels(): string[] {
  return [
    ONDERNEMING.rechtsvorm ? `${ONDERNEMING.naam} (${ONDERNEMING.rechtsvorm})` : ONDERNEMING.naam,
    ONDERNEMING.adres,
    ONDERNEMING.kvk ? `KvK-nummer ${ONDERNEMING.kvk}` : '',
    ONDERNEMING.btwNummer ? `Btw-nummer ${ONDERNEMING.btwNummer}` : '',
    ONDERNEMING.email,
  ].filter(Boolean);
}

export const BTW_VRIJ_TEKST = 'Vrijgesteld van btw (kleineondernemersregeling).';

// De factuur als gewone tekst, voor in de e-mail.
export function factuurTekst(f: FactuurRegel, link: string): string {
  const b = berekenBedragen(f.bedragCent);
  const bedragen = b.btwPercentage
    ? [`Bedrag zonder btw: ${euro(b.exclCent)}`, `Btw ${b.btwPercentage}%: ${euro(b.btwCent)}`, `Totaal: ${euro(b.totaalCent)}`]
    : [`Totaal: ${euro(b.totaalCent)}`, BTW_VRIJ_TEKST];

  return [
    `Beste ${f.partnerNaam},`,
    'Dank je wel voor je betaling. Hieronder staat je factuur. Je hoeft niets meer te doen: het bedrag is al betaald.',
    [`FACTUUR ${f.factuurnummer}`, `Factuurdatum: ${factuurDatum(f.factuurdatum)}`].join('\n'),
    ['Van:', ...afzenderRegels()].join('\n'),
    ['Aan:', f.partnerNaam, f.partnerPlaats || '', `Partnernummer ${f.partnernummer}`].filter(Boolean).join('\n'),
    [`Omschrijving: ${f.omschrijving}`, ...bedragen, `Betaald op ${factuurDatum(f.factuurdatum)} via iDEAL.`].join('\n'),
    `Wil je de factuur afdrukken of bewaren? Log in en open:\n${link}`,
    'Klopt er iets niet? Beantwoord deze mail, dan kijken we ernaar.',
    'Met vriendelijke groet,\nDirk',
  ].join('\n\n');
}
