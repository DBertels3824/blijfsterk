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
  // Wordt sinds 2 jan 2027 niet meer gevraagd; oude aanvragen kunnen het nog hebben.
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

// De bevestiging die de bezoeker per mail krijgt na een aanvraag. Eén tekst op één plek:
// de site verstuurt hem (zodra de maildienst werkt) en Dirk kan hem vanaf de beheerpagina
// in zijn eigen mailprogramma openen.
export function bevestigingOnderwerp(): string {
  return 'Je aanvraag bij Blijf Sterk is binnen';
}

export function bevestigingTekst(
  a: Pick<TrainerAanvraag, 'naam' | 'plaats' | 'vorm' | 'wens' | 'email'>,
  siteUrl: string,
): string {
  const regels = [
    `Naam: ${a.naam}`,
    `Woonplaats: ${a.plaats}`,
    `Hoe wil je trainen: ${vormLabel(a.vorm)}`,
    `Wat wil je bereiken: ${a.wens || 'niet ingevuld'}`,
    `E-mailadres: ${a.email}`,
  ];
  return [
    `Beste ${a.naam},`,
    'Dank je wel voor je aanvraag. Die is goed bij ons binnengekomen.',
    `Dit heb je ingevuld:\n${regels.join('\n')}`,
    `Hoe gaat het verder?\nWij zoeken trainers bij jou in de buurt. Elke trainer controleren wij zelf: eerst een Verklaring Omtrent het Gedrag (VOG), een verzekering en een diploma. Je krijgt hooguit ${MAX_VOORSTELLEN} trainers te zien en kiest zelf met wie je kennismaakt. We zoeken hooguit ${ZOEKTIJD_WEKEN} weken. Je hoort van ons, ook als we niemand vinden.`,
    'Aanvragen kost je niets en je zit nergens aan vast.',
    `Klopt er iets niet, of wil je je aanvraag intrekken? Beantwoord dan deze mail.`,
    `Onze voorwaarden: ${siteUrl}/voorwaarden\nHoe wij met je gegevens omgaan: ${siteUrl}/privacy\nZo controleren wij een trainer: ${siteUrl}/trainer-zoeken#veilig`,
    'Hartelijke groet,\nDirk\nBlijf Sterk',
  ].join('\n\n');
}
