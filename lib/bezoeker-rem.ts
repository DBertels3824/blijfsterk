import { createHash } from 'node:crypto';

// Bescherming tegen robots op de open formulieren (trainer aanvragen, winkel).
// Alleen voor server-code (routes onder /api).

// Hooguit zoveel aanvragen per uur vanaf hetzelfde internetadres.
export const MAX_AANVRAGEN_PER_UUR = 3;
// Noodrem: hooguit zoveel aanvragen per dag in totaal. Ruim boven wat we verwachten.
export const MAX_AANVRAGEN_PER_DAG = 150;
// Winkel: hooguit zoveel keer per e-mailadres per dag, en in totaal per dag.
export const MAX_INTERESSE_PER_ADRES = 3;
export const MAX_INTERESSE_PER_DAG = 100;
// Een formulier dat sneller is ingevuld dan dit, komt niet van een mens.
export const MIN_INVULTIJD_MS = 2000;

// We bewaren nooit het internetadres zelf, alleen een onomkeerbare afkorting ervan.
// Zelfde rekenwijze als op de hulppagina.
export function ipHash(req: Request): string {
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'onbekend';
  return createHash('sha256').update(`blijfsterk:${ip}`).digest('hex').slice(0, 24);
}

// De browser stuurt mee hoe lang het formulier open stond (in milliseconden).
// Ontbreekt dat getal of is het te klein, dan is het geen gewone bezoeker.
export function teSnelIngevuld(duur: unknown): boolean {
  return typeof duur !== 'number' || !Number.isFinite(duur) || duur < MIN_INVULTIJD_MS;
}

export const TE_SNEL_MELDING = 'Dat ging wel erg snel. Wacht een paar tellen en probeer het nog eens.';
export const TE_VAAK_MELDING = 'Je hebt dit kort geleden al een paar keer verstuurd. Probeer het over een uur nog eens, of mail ons.';
export const TE_DRUK_MELDING = 'Het is nu erg druk. Probeer het later nog eens, of mail ons.';
