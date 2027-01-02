// De feitenbank voor de socials.
//
// VASTE REGEL: de agenten die berichten schrijven (weekplanner en statements) mogen
// alleen putten uit wat hier staat. Een feit dat hier niet staat, bestaat voor hen niet.
// De code controleert dat: een bericht met een onbekend feit-nummer wordt geweigerd,
// en de bron zet de code er zelf onder (niet de AI).
//
// Nieuwe feiten en uitspraken voegt Dirk toe, niet een agent. Alles hieronder staat al
// op de site. De gezondheidsfeiten moeten nog worden nagelopen door een fysiotherapeut
// of arts (zie CLAUDE.md).

export type Feit = {
  id: string;
  tekst: string;
  // Waar het vandaan komt. 'Blijf Sterk' = onze eigen werkwijze, geen bron nodig.
  bron: string;
  bronUrl?: string;
  soort: 'gezondheid' | 'werkwijze';
};

export const FEITEN: Feit[] = [
  {
    id: 'spierverlies',
    tekst:
      'Vanaf ongeveer je 40e verlies je spiermassa als je niet traint. Grofweg 5 tot 10 procent per tien jaar.',
    bron: 'Mitchell e.a., 2012',
    bronUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3429036/',
    soort: 'gezondheid',
  },
  {
    id: 'opbouwen-kan-altijd',
    tekst: 'Met trainen bouw je op elke leeftijd weer spieren op.',
    bron: 'Mitchell e.a., 2012',
    bronUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3429036/',
    soort: 'gezondheid',
  },
  {
    id: 'hooguit-drie',
    tekst: 'Wij zoeken trainers bij jou in de buurt. Jij kiest zelf, uit hooguit drie.',
    bron: 'Blijf Sterk',
    soort: 'werkwijze',
  },
  {
    id: 'aanvragen-kost-niets',
    tekst: 'Een trainer aanvragen kost niets en je hebt geen account nodig.',
    bron: 'Blijf Sterk',
    soort: 'werkwijze',
  },
  {
    id: 'wij-controleren',
    tekst:
      'Wij controleren elke trainer zelf: een Verklaring Omtrent het Gedrag (VOG), een verzekering en een diploma.',
    bron: 'Blijf Sterk',
    soort: 'werkwijze',
  },
  {
    id: 'samen-trainen',
    tekst: 'Samen trainen is gezelliger, en je slaat minder snel een keer over.',
    bron: 'Blijf Sterk',
    soort: 'werkwijze',
  },
];

// Waar mensen het voor doen. Dezelfde zes als op de startpagina.
export const DOELEN: string[] = [
  'Stevig op je benen: zeker lopen, ook op een natte stoep of een donkere trap.',
  'Zelf de boodschappen: twee volle tassen dragen en de trap op.',
  'Makkelijk opstaan: uit een lage stoel, uit bed, uit de auto.',
  'Klussen in huis en tuin: het trapje op, de heg knippen.',
  'De kleinkinderen bijhouden: optillen, op de grond spelen en zelf weer opstaan.',
  'Eropuit blijven gaan: wandelen, fietsen, op reis.',
];

// Uitspraken die Dirk heeft goedgekeurd. De agent mag nieuwe voorstellen;
// die komen pas hier te staan als Dirk ze overneemt.
export const UITSPRAKEN: string[] = [
  'Sterk blijven doe je niet alleen.',
];

export type BerichtSoort = 'uitspraak' | 'tip' | 'vraag' | 'feit' | 'trainer' | 'filmpje';

export const SOORT_NAAM: Record<BerichtSoort, string> = {
  uitspraak: 'Uitspraak',
  tip: 'Tip met een stukje trainingsvideo',
  vraag: 'Vraag aan de volgers',
  feit: 'Feit met bron',
  trainer: 'Een trainer in beeld',
  filmpje: 'Filmpje van Dirk',
};

// De vaste mix van een week. De code bepaalt welke soort op welke dag komt, niet de AI.
export const WEEKMIX: { dag: string; soort: BerichtSoort }[] = [
  { dag: 'Maandag', soort: 'uitspraak' },
  { dag: 'Dinsdag', soort: 'tip' },
  { dag: 'Woensdag', soort: 'vraag' },
  { dag: 'Donderdag', soort: 'feit' },
  { dag: 'Vrijdag', soort: 'trainer' },
  { dag: 'Zaterdag', soort: 'uitspraak' },
  { dag: 'Zondag', soort: 'filmpje' },
];

export const PLEKKEN = ['facebook', 'instagram', 'linkedin'] as const;
export type Plek = (typeof PLEKKEN)[number];
export const PLEK_NAAM: Record<Plek, string> = { facebook: 'Facebook', instagram: 'Instagram', linkedin: 'LinkedIn' };

export type SocialBericht = {
  dag: string;
  soort: BerichtSoort;
  // De korte tekst die op het plaatje komt.
  tekst: string;
  // Alleen bij een feit: het nummer uit FEITEN. De code zet de bron erbij.
  feitId: string | null;
  bron: string | null;
  bijschrift: Record<Plek, string>;
  // Voor Dirk: wat hij zelf nog moet doen (een filmpje opnemen, een trainer vragen).
  watDirkDoet: string | null;
  // Woorden die naar een medische belofte ruiken. Dirk kijkt daar extra naar.
  letOp: string | null;
};

// Woorden die in een publieke tekst niet mogen staan zonder dat een mens ernaar kijkt.
const RISICO = /genees|geneest|voorkom|garantie|gegarandeerd|bewezen|nooit meer|medicijn|behandel|ziekte|pijnvrij|artrose|osteoporose|diabetes|dementie|valpreventie/i;

export function medischRisico(tekst: string): string | null {
  const treffer = tekst.match(RISICO);
  return treffer ? `Hier staat "${treffer[0]}". Dat kan een medische belofte zijn: lees dit extra goed.` : null;
}
