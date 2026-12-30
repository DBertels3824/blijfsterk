// Aanvragen van bezoekers die een trainer zoeken (tabel `trainer_aanvragen`).
// Eén plek voor de keuzes en de teksten, zodat formulier en beheerpagina gelijk blijven.

export type AanvraagVorm = 'alleen' | 'groep' | 'weet_niet';

export const VORMEN: { waarde: AanvraagVorm; label: string }[] = [
  { waarde: 'alleen', label: 'Alleen, één op één' },
  { waarde: 'groep', label: 'In een kleine groep' },
  { waarde: 'weet_niet', label: 'Weet ik nog niet' },
];

export type AanvraagStatus = 'nieuw' | 'bezig' | 'voorgesteld' | 'afgerond' | 'geen_trainer';

export const STATUSSEN: { waarde: AanvraagStatus; label: string }[] = [
  { waarde: 'nieuw', label: 'Nieuw' },
  { waarde: 'bezig', label: 'We zoeken' },
  { waarde: 'voorgesteld', label: 'Voorstellen gestuurd' },
  { waarde: 'afgerond', label: 'Afgerond' },
  { waarde: 'geen_trainer', label: 'Geen trainer gevonden' },
];

export type TrainerAanvraag = {
  id: string;
  created_at: string;
  naam: string;
  email: string;
  telefoon: string | null;
  plaats: string;
  vorm: AanvraagVorm;
  wens: string | null;
  status: AanvraagStatus;
  notitie: string | null;
};

// Hoe lang we hooguit zoeken (besluit Dirk, 30 dec 2026).
export const ZOEKTIJD_WEKEN = 3;
// Hoeveel trainers een klant hooguit te zien krijgt.
export const MAX_VOORSTELLEN = 3;

export function vormLabel(vorm: string): string {
  return VORMEN.find((v) => v.waarde === vorm)?.label ?? vorm;
}

export function statusLabel(status: string): string {
  return STATUSSEN.find((s) => s.waarde === status)?.label ?? status;
}
