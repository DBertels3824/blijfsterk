// Voorstellen: welke trainer hoort bij welke aanvraag. Gedeeld door het trainer-dashboard
// en de beheerpagina. De regels zelf staan in de database (sql/voorstellen.sql).

export type VoorstelStatus = 'voorgesteld' | 'gekozen' | 'aangenomen' | 'afgewezen' | 'niet_gekozen' | 'afgerond';

export const VOORSTEL_STATUS: Record<VoorstelStatus, string> = {
  voorgesteld: 'Voorgesteld aan de klant',
  gekozen: 'Klant wil kennismaken',
  aangenomen: 'Trainer heeft aangenomen',
  afgewezen: 'Trainer nam niet aan',
  niet_gekozen: 'Klant koos een ander',
  afgerond: 'Afgerond',
};

export function voorstelStatusLabel(status: string): string {
  return VOORSTEL_STATUS[status as VoorstelStatus] || status;
}

// Wat de ingelogde trainer van een voorstel ziet (uit de functie mijn_voorstellen).
// Naam, e-mail en telefoon van de klant zijn leeg tot de kennismaking is aangenomen én betaald.
export type MijnVoorstel = {
  id: string;
  trainer_id: string;
  status: VoorstelStatus;
  aangemaakt_op: string;
  plaats: string;
  vorm: string;
  wens: string | null;
  kennismaking_cent: number;
  vervolg_cent: number;
  betaling_status: string | null;
  contact_vrij: boolean;
  klant_naam: string | null;
  klant_email: string | null;
  klant_telefoon: string | null;
  trainer_verder: boolean | null;
  vraag_vervolg: boolean;
};

export const euroCent = (cent: number) => `€ ${(cent / 100).toFixed(2).replace('.', ',')}`;
