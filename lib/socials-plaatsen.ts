import type { Plek } from '@/lib/feitenbank';

// Het plaatsen van goedgekeurde berichten op de socials.
//
// Dit is vaste code, geen AI: er wordt precies geplaatst wat Dirk heeft goedgekeurd.
//
// STAND (2 jan 2027): de socials zijn nog NIET gekoppeld. Er bestaan nog geen accounts
// en geen sleutels. Zolang de sleutels hieronder ontbreken, plaatst deze code niets en
// meldt hij "nog niet gekoppeld". De echte aanroepen naar Facebook, Instagram en LinkedIn
// komen in `plaatsOp` zodra de accounts er zijn; tot dan is dat deel bewust leeg.
//
// Sleutels (maakt Dirk zelf aan, staan alleen in Vercel):
//   Facebook:  FACEBOOK_PAGE_ID, FACEBOOK_PAGE_TOKEN
//   Instagram: INSTAGRAM_ACCOUNT_ID, FACEBOOK_PAGE_TOKEN
//   LinkedIn:  LINKEDIN_ORG_ID, LINKEDIN_TOKEN

export type PlekStand = {
  stand: 'geplaatst' | 'mislukt' | 'niet_gekoppeld';
  op: string;
  melding: string | null;
};

export type TePlaatsen = {
  id: string;
  tekst: string;
  bron: string | null;
  bijschrift: string;
};

const SLEUTELS: Record<Plek, string[]> = {
  facebook: ['FACEBOOK_PAGE_ID', 'FACEBOOK_PAGE_TOKEN'],
  instagram: ['INSTAGRAM_ACCOUNT_ID', 'FACEBOOK_PAGE_TOKEN'],
  linkedin: ['LINKEDIN_ORG_ID', 'LINKEDIN_TOKEN'],
};

export function isGekoppeld(plek: Plek): boolean {
  return SLEUTELS[plek].every((naam) => Boolean(process.env[naam]));
}

// Plaatst één bericht op één plek. Gooit nooit een fout: het resultaat zegt wat er gebeurd is.
export async function plaatsOp(plek: Plek, bericht: TePlaatsen): Promise<PlekStand> {
  const op = new Date().toISOString();
  if (!isGekoppeld(plek)) return { stand: 'niet_gekoppeld', op, melding: null };
  if (!bericht.bijschrift.trim()) return { stand: 'mislukt', op, melding: 'Er is geen bijschrift.' };

  // Hier komt de echte aanroep per plek. Die bouwen we pas als de accounts bestaan,
  // zodat we hem meteen echt kunnen testen en de actuele regels van elk platform kennen.
  return { stand: 'mislukt', op, melding: 'De koppeling is nog niet gebouwd.' };
}
