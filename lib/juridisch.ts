// Gegevens van de onderneming achter Blijf Sterk, zoals ze op de pagina's
// /voorwaarden en /privacy staan. Dirk vult dit zelf aan; lege velden worden
// op de pagina's niet getoond.
export const ONDERNEMING = {
  naam: 'Blijf Sterk',
  rechtsvorm: '', // bijv. 'eenmanszaak' of 'B.V.'
  kvk: '', // 8 cijfers
  adres: '', // straat + huisnummer, postcode + plaats
  email: 'info@blijfsterk.nl',
  // Voor facturen aan partners. Zonder KvK-nummer, adres en btw-keuze wordt er
  // geen factuur gemaakt of verstuurd (zie lib/factuur.ts).
  btwNummer: '', // bijv. 'NL001234567B01'. Leeg laten bij de kleineondernemersregeling.
  // Is Blijf Sterk vrijgesteld van btw (kleineondernemersregeling)? Dan true, en
  // staat er geen btw op de factuur. Laten bevestigen door de boekhouder.
  btwVrijgesteld: false,
};

// Btw-tarief op facturen aan partners. De bedragen die een partner betaalt zijn
// inclusief btw; de factuur rekent terug naar het bedrag zonder btw.
export const BTW_PERCENTAGE = 21;

// Datum van de laatste versie van de voorwaarden en de privacyverklaring.
// Bij elke inhoudelijke wijziging aanpassen.
export const JURIDISCH_VERSIE = '13 oktober 2026';

// Zolang dit op true staat, tonen beide pagina's een melding dat de tekst een
// concept is dat nog door een jurist wordt nagekeken. Op false zetten na de
// beoordeling.
export const JURIDISCH_CONCEPT = true;

// Tarieven zoals ze in de voorwaarden genoemd worden. Eén plek, zodat de
// tekst en de betaalpagina niet uit elkaar lopen.
export const TARIEVEN = {
  matchvergoeding: 35,
  gratisMatchesFoundingPartner: 2,
  partnerabonnementPerMaand: 29,
  // Eenmalig inschrijfgeld voor partners, na toelating (besloten 13 okt 2026).
  inschrijfgeld: 25,
  // Geldt voor trainers én sportscholen (besloten 13 okt 2026: sportscholen
  // betalen dezelfde matchvergoeding; de ledenbonus uit het partnerplan vervalt).
};
