// De artikelen van Blijf Sterk. Dit is de enige bron voor de lijst op /artikelen
// en voor de artikelpagina's op /artikelen/<slug>.
//
// Een nieuw artikel = één blok hieronder. Regels:
// - Geen medische claims. Laat teksten over gezondheid eerst nakijken.
// - `concept: true` = nog niet klaar. Zo'n artikel staat NIET op de live site;
//   je ziet het alleen op de eigen computer (met een duidelijk label "Concept").
// - `pad` = het artikel heeft al een eigen pagina op de site (zoals
//   "Waarom krachttraining"). De lijst linkt daar dan naartoe.

export type ArtikelBlok = { kop?: string; tekst: string };

export type Artikel = {
  slug: string;
  titel: string;
  samenvatting: string;
  pad?: string;
  inhoud?: ArtikelBlok[];
  concept?: boolean;
};

export const ARTIKELEN: Artikel[] = [
  {
    slug: 'waarom-krachttraining',
    titel: 'Waarom krachttraining zo goed voor je is',
    samenvatting: 'Wat onderzoek laat zien over krachttraining na je 55e, op een rij.',
    pad: '/waarom-krachttraining',
  },
  {
    slug: 'voorbeeld-artikel',
    titel: 'Voorbeeld van een artikel',
    samenvatting: 'Dit is een plaatshouder. Zo ziet een artikel eruit zodra er tekst is.',
    concept: true,
    inhoud: [
      { tekst: 'Hier komt de inleiding van het artikel. Deze tekst is een plaatshouder.' },
      { kop: 'Een tussenkop', tekst: 'Hier komt een alinea. Deze tekst is een plaatshouder.' },
    ],
  },
];

// Concepten tonen we alleen tijdens het bouwen, nooit op de live site.
const TOON_CONCEPTEN = process.env.NODE_ENV !== 'production';

export function zichtbareArtikelen(): Artikel[] {
  return ARTIKELEN.filter((a) => !a.concept || TOON_CONCEPTEN);
}

export function vindArtikel(slug: string): Artikel | undefined {
  return zichtbareArtikelen().find((a) => a.slug === slug);
}

export function artikelPad(artikel: Artikel): string {
  return artikel.pad ?? `/artikelen/${artikel.slug}`;
}
