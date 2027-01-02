# Blijf Sterk — instructies voor Claude Code

Dit is het enige document dat je bij de start van een sessie moet lezen.
Wat er allemaal gebouwd is, staat hieronder in het kort. De volledige geschiedenis per sessie staat in `claude/status.md` (archief, alleen lezen als je iets wilt opzoeken).

## Wat dit is
Blijf Sterk is een platform voor mensen vanaf 45 jaar die sterk willen blijven (besluit Dirk 2 jan 2027: was 55-plus; de teksten op de site zeggen nu 45. Niet aangepast: de concept-artikelen in `lib/artikelen.ts`, waar 55 soms bij een gezondheidsadvies hoort, de zoekterm in `/api/echte-trainers` en de opslagsleutel `ervaring_55plus`).
Gratis voor gebruikers. Dirk (de eigenaar) is ook "Dirk, je virtuele coach" in de app.
Inkomsten komen van trainers, sportscholen en sponsors.

Live: https://www.blijfsterk.nl (`blijfsterk.nl` stuurt door; DNS bij Yourhosting, werking bevestigd op 30 dec 2026). Het oude adres https://blijfsterk.vercel.app werkt ook nog. In de code is `vercel.app` omgezet (30 dec).

## Stack
- Next.js (App Router, TypeScript), mappen `app/` en `lib/`. **Dit is een nieuwere Next.js dan je kent:** lees de relevante gids in `node_modules/next/dist/docs/` vóór je code schrijft (zie `AGENTS.md`).
- Supabase: auth, database, opslag. Project-id `scspksvgftrjbpucmyed`. Migraties via de Supabase-tool; SQL-bestanden staan in `sql/`.
- Vercel: hosting, auto-deploy vanaf GitHub `main`. Cron in `vercel.json` (`/api/cron/inactief` dagelijks, `/api/cron/opschonen` wekelijks).
- Anthropic API: coach-chat, aanbevelingsagent en hulp-assistent.
- Mollie: betalingen. Code staat klaar, account nog niet actief.
- Resend: e-mail. Code staat klaar, nog niet ingesteld.
- Scripts in `scripts/` (Node, draaien in `cmd` in deze map).
- Laptop: poort 3000 is bezet door een ander project; start de voorbeeldserver via `.claude/launch.json` op een vrije poort.

## Hoe Dirk werkt
- Dirk is niet-technisch. Praat in korte zinnen. Altijd Nederlands.
- Leg uit wat je gaat doen vóór je het doet. Geen jargon zonder uitleg.
- Vraag bij twijfel. Doe geen grote herstructureringen zonder overleg.
- Dirk doet commit en push zelf in GitHub Desktop. Vraag eerst voordat je zelf commit.
- Sleutels (API-keys, Mollie, Supabase, Resend) maakt Dirk altijd zelf aan. Vraag er nooit om in de chat. Staat er een sleutel zichtbaar in een screenshot, wijs dan op rotatie.
- Betalingen of financiële transacties voer je nooit zelf uit.
- Na elke codewijziging: `npx tsc --noEmit -p .` draaien. Pas klaar bij EXIT 0.
- Na een deploy: Dirk kijkt op vercel.com bij Deployments of het op "Ready" staat.
- Werk je iets af? Zet het kort in dit bestand bij "Openstaand" (en haal af wat klaar is). Geen sessielogboek meer bijhouden.

## Vaste regels
- **Nooit laten verzinnen door een AI-agent** wat gecontroleerd moet zijn: matching-ids, oefeningen, video-beweging. Alles komt uit `lib/oefeningen.ts` of de database. De code stuurt, de AI praat eromheen.
- **Nieuwe functies eerst toetsen aan het verdienmodel.** Vraag: geeft dit iets weg waar normaal voor betaald wordt? Daarom: gebruikers zien alleen eigen partnertrainers, oefeningen staan achter login, chat gaat pas open na betaling van de matchvergoeding.
- **Elke nieuwe publieke tabel in Supabase krijgt in dezelfde migratie expliciete GRANTs** voor anon/authenticated/service_role. Verplicht vanaf 30 okt 2026. Plus RLS-policies.
- Admin-only pagina's: gate via `lib/admin.ts`, redirect naar `/dashboard`. Rol-only pagina's: zelfde patroon op `profiles.rol` of `trainers.user_id`.
- `SUPABASE_SERVICE_ROLE_KEY` alleen server-side (cron en `/api/*`-routes). Nooit in client-code. Staat in Vercel; lokaal ontbreekt hij, dus routes die hem nodig hebben zijn lokaal niet echt te testen.
- Chatberichten met extra UI-velden filteren tot `role`/`content` vóór ze naar de Anthropic API gaan.
- Persoonsgegevens zoals naam in auth user-metadata, niet in een nieuwe kolom.
- Geen beeldmateriaal van derden zonder duidelijke commerciële licentie. Foto's en video's maakt Dirk zelf in Canva/Runway.
- Een gewijzigde env-var in Vercel werkt pas na een redeploy.
- Debug-truc: tijdelijk de echte foutmelding in de UI tonen, daarna opruimen.
- Bij elke wijziging aan de site, prijzen of werkwijze: `lib/klantenservice-kennis.ts` bijwerken (de hulp-assistent antwoordt alleen daaruit).
- Node-scripts loggen in met Dirks admin-wachtwoord (verborgen ingetypt, nooit opgeslagen). Sessies verlopen na 1 uur; scripts loggen zelf opnieuw in en controleren elke opslag.

## Verdienmodel (kern)
- Gebruikers: gratis.
- Partners (trainer, fysiotherapeut, sportmasseur, voedingsdeskundige, sportschool): eenmalig inschrijfgeld €25 (`TARIEVEN.inschrijfgeld` in `lib/juridisch.ts`; zonder betaling geen zichtbaarheid), matchvergoeding €35 per nieuwe klant (eerste 2 gratis als founding partner), later partnerabonnement €29/mnd. Sportscholen betalen hetzelfde als trainers.
- Sponsors €250–1.000/mnd, merchandise (winkel, nog zonder betaalflow).
- **Principe:** gebruikers zien alleen onze eigen partners. Contact loopt via de chat op het platform, die pas opengaat na betaling van de matchvergoeding. Zo kan niemand om de fee heen.
- Details: `claude/partnerplan-trainers-sponsors.md`.

## Huisstijl
Kleuren als CSS-variabelen in `app/globals.css`:
geel `#FFBE0A`, oranje `#FF8601`, dieporanje `#E85D00` (alleen in verlopen/iconen/achtergronden), crème `#FFF8EE`, leestekst `#2B1B0E`.
Tekstkleuren: hulptekst `#6F5A48`, oranje tekst/links `#B34500`, waarschuwing `#9E5A18`. Alle ≥ 5:1 op crème.
IBM Plex Sans, basis 17px. Niets onder 15px. Knoppen minimaal 52px hoog.
Doelgroep 45+: grote letters, één hoofdknop per scherm, geen afleiding.
Naam overal: "Dirk, je virtuele coach". Geen medische claims in publieke teksten.

## Wat er gebouwd is (kaart)
- **Account en intake:** `/login` (ook helper-stand "Ik help mijn vader of moeder": account blijft van de oudere, geen meekijken), `/intake` (ook profielpagina), `/wachtwoord-resetten`. Naam in user-metadata.
- **Dashboard:** icoontegels, lettergrootte-knop (`bs-grote-tekst` in localStorage), "laatst gedaan" per oefening (`lib/datum.ts`).
- **Oefeningen:** `lib/oefeningen.ts` (12 oefeningen, 5 categorieën), `lib/oefening-videos.ts` (id → video; alle 12 hebben video met logo rechtsonder), `/oefeningen` en weekschema `/oefeningen/schema` (achter login). `/waarom-krachttraining`.
- **Coach:** `CoachWidget.tsx` + `/api/coach`. Vraagt een inlogbewijs (Bearer-token) en heeft limieten (15/uur, 60/dag per gebruiker, noodrem 2000/dag; `lib/coach-toegang.ts`, tabel `coach_gebruik`). Verwijst naar de bibliotheek met een echte knop.
- **Matching:** `/matching` (alleen partners met `zichtbaar = true`; nu alleen voor admin zichtbaar in menu), aanbevelingsagent `/api/aanbeveling` (id's hard gecontroleerd in code), match kiezen `/api/match/kies`, gesprekken `/gesprekken` (`lib/gesprekken.ts`).
- **Partners:** `/word-partner` (vijf typen), alle beroepsregels in `lib/partnertypen.ts`, toetsing in `lib/toetsing.ts`, partner-rij en inschrijfgeld in `lib/partners.ts`, dashboards `/trainer-dashboard` en `/sportschool-dashboard`. Fysiotherapeut: BIG-nummer altijd handmatig controleren door Dirk. Nieuw beroep = één blok in `partnertypen.ts` + CHECK-regel in de database.
- **Betalen:** `lib/mollie.ts`, `/api/betalingen/start|webhook|kwijtschelden`, admin `/admin/betalingen`. Partnernummers `BS-10001` en verder (`nieuw_partnernummer()`).
- **Admin:** `/admin/aanmeldingen`, `/admin/kandidaten` (trainers uitnodigen), `/admin/trainers-zoeken`, `/admin/product-interesse`, `/admin/betalingen`, `/admin/klantenservice`.
- **Trainerlijst:** tabel `trainer_kandidaten` (7681 trainers, 6995 met e-mail, nog niemand uitgenodigd). Scripts `verzamel-trainers.mjs`, `importeer-trainers.mjs`, `vind-emails.mjs`, `maak-uitnodigingslinks.mjs`. CSV/xlsx/mailing staan in `.gitignore`.
- **Klantenservice-agent:** `/hulp` (ook zonder account), `lib/klantenservice*.ts`, postvak `/admin/klantenservice`, tabellen `support_tickets`/`support_berichten`/`support_concepten`/`email_log`. De assistent verstuurt zelf nooit mail; alleen Dirk. Ontwerp en veiligheidsregels: `claude/klantenservice-agent.md`.
- **E-mail:** `lib/email.ts` (Resend, met logboek en noodremmen), inkomende route `/api/klantenservice/mail`.
- **Juridisch (concept):** `/voorwaarden` (gebruikers, trainers, sportscholen), `/privacy`, gegevens in `lib/juridisch.ts` (`JURIDISCH_CONCEPT` staat op true tot de jurist klaar is).
- **Overig:** sponsorbanner (`lib/sponsors.ts`, eigen logo er tijdelijk in: eruit vóór lancering), winkel `/winkel`, pushmeldingen (tabel `push_subscriptions`, `sql/push_subscriptions.sql` mogelijk nog niet uitgevoerd: controleren).

## Voorstellen (nog niets gebouwd)
Uitgewerkt in `claude/`. Hier alleen de kern.
- **Virtuele coach en de ladder** (`claude/voorstel-virtuele-coach-sessies.md`, details in `…-uitgebreid.md`): coach laat leden op afspraak oefenen, persoonlijk en opbeurend, en houdt bij wat ze doen. Doel: basis thuis **zonder gewichten**, daarna trainen met anderen. Ladder: basis thuis → online groepsles met trainer → zaal of trainer aan huis → groepje van 3–5 bij een lid thuis. De coach dringt nooit aan. Betalers: lid, partner (€35), zorgverzekeraar (alleen totalen, nooit per persoon), kinderen als cadeau (account blijft van de ouder). App Store: eerst web-app goed inrichten, winkel-app pas na de proeven. Proef A: online groep, één founding-partner-trainer, 6–8 mensen, 4 weken, zonder bouwen. Proef B: coach fase 0, tien testers, 4 weken, zodra de basisset zonder gewichten klaar is.
- **Proef zonder account** (`claude/voorstel-proef-zonder-account.md`): advies is beginnen met fase 0, alleen een regio-formulier in één pilotregio.
- **Blijf Sterk 2.0** (`claude/concept-blijfsterk-2.md`, 16 dec 2026): heroverweging van het hele model. Kern: één pagina "Vandaag" met een dagelijkse sessie, affiliate alleen als service, geld van organisaties en van leden (groepsles, jaarkaart), trainers eerst als gratis ambassadeur, echte mensen filmen, weinig agents. Begint met fase 0: vier weken gesprekken zonder bouwen. **Dirk heeft nog niet beslist.** Tot dan gelden de vaste regels hierboven. Onderbouwing: `reports/Blijf Sterk verdienmodel met affiliate.md`; kritiek van negen rollen: `claude/panel-2026-12/`. Samenvatting in slides: `blijfsterk-2-concept.pptx` (24 slides, los in de projectmap).
- **Blijf Sterk klein beginnen** (`claude/concept-blijfsterk-klein.md`, 30 dec 2026): nieuwste richting van Dirk, kleiner dan 2.0. Open site zonder inlog voor bezoekers, thuis trainen (alle oefeningen open, eerst foto's met virtuele personages), brede webshop met affiliate, geen virtuele coach, Dirk geeft later zelf training (na certificaat), en op verzoek een trainer zoeken: agent zoekt en stelt de mail op, klant kiest uit hooguit 3 trainers, na twee weken de vraag of ze verder gaan, dan factuur naar de trainer. Matchvergoeding per klant: € 17,50 via Mollie als de trainer de kennismaking aanneemt, € 50 als beiden verder gaan. In Amersfoort en omgeving staat Dirk zelf als een van de drie. **Nog niets gebouwd.** Tot Dirk definitief kiest gelden de vaste regels hierboven.
- **Beslissingen die Dirk nog moet nemen:** zie hoofdstuk 14 van het concept 2.0, sectie 8 van het korte coach-voorstel en sectie 9 van het proef-voorstel. Vraag er niet naar tenzij het ter zake doet.

## Documenten in `claude/`
- `partnerplan-trainers-sponsors.md` — verdienmodel, toetsing, matchflow, werving.
- `ux-analyse-2026-09-22.md` — UX-punten voor 55+; welke gedaan, welke open.
- `klantenservice-agent.md` — hulp-assistent en e-mail.
- `autonomie-check-2026-10-13.md` — wat het platform nog niet zelf kan.
- `voorstel-virtuele-coach-sessies.md` (kort) en `…-uitgebreid.md`; `voorstel-proef-zonder-account.md`.
- `status.md` — sessielogboek tot 5 nov 2026 (archief).
- Los in de projectmap: `blijfsterk-coach-ontwerp.pptx` (15 slides, nog niet door Dirk bekeken).

## Open site: stap 1 van "klein beginnen" (30 dec 2026, lokaal gebouwd, nog niet gepusht)
- **Gebouwd:** startpagina voor bezoekers zonder account; `/oefeningen` en `/oefeningen/schema` open zonder inlog ("laatst gedaan" en afvinken alleen nog voor wie ingelogd is); artikelen op `/artikelen` en `/artikelen/[slug]` (bron: `lib/artikelen.ts`, `concept: true` staat nooit live); menu en voettekst: Thuis trainen, Artikelen, Winkel, Voor trainers, Hulp, Inloggen voor trainers.
- **Verborgen, niet verwijderd:** de coach (`COACH_ZICHTBAAR` in `lib/site-stand.ts`; `/api/coach` bestaat nog), dashboard en intake van gebruikers (uit het menu), `/voor-wie` en `/hoe-het-werkt` (nergens meer gelinkt, tekst is verouderd), de helper-knop op `/login`.
- Dit vervangt de vaste regel "oefeningen staan achter login".
- **Nog doen:** `/word-partner`, de voorwaarden en `lib/klantenservice-kennis.ts` noemen nog de oude prijzen (€25 en €35): aanpassen bij stap 3. `/waarom-krachttraining` bevat stellige gezondheidsuitspraken: laten nalopen. Daarna stap 2 (webshop met affiliate), nieuwsbrief, stap 3 (zoek een trainer), stap 4 (trainingen van Dirk).

## Zoek een trainer: eerste deel van stap 3 (30 dec 2026, lokaal gebouwd, nog niet gepusht)
- **Gebouwd:** `/trainer-zoeken` (uitleg + aanvraagformulier zonder account, `AanvraagFormulier.tsx`), beheerpagina `/admin/trainer-aanvragen` (lijst + stand zetten), keuzes en teksten in `lib/trainer-aanvragen.ts`. Startpagina is omgebouwd: hoofdknop is nu "Vind een trainer bij jou in de buurt", thuis trainen is de tweede keuze. "Zoek een trainer" staat in menu en voettekst; het menu klapt in onder 1180 px.
- **Tabel `trainer_aanvragen` bestaat** (aangemaakt 30 dec 2026, SQL in `sql/trainer-aanvragen.sql`; met GRANTs en RLS: bezoeker mag alleen toevoegen, alleen de beheerder leest en werkt bij). Het formulier is nog niet met een echte inzending getest.
- **Alles is handwerk:** er gaat geen mail vanzelf weg (Resend is niet ingesteld). Dirk leest de aanvraag, zoekt en mailt zelf. De site belooft "bericht per e-mail bij elke stap" en "hooguit 3 weken".
- **Veiligheid (31 dec 2026):** `/trainer-zoeken` heeft een blok "Zo letten wij op wie je ontmoet": wat we van een trainer vragen (VOG, verzekering, diploma, EHBO, KvK, kleine betaling via de bank) en dat Blijf Sterk geen partij is bij de afspraken tussen klant en trainer. Die laatste zin moet de jurist nalopen. Er staan bewust geen sterren of cijfers: beoordelingen bestaan nog niet. De "kleine betaling via de bank" klopt pas als Mollie werkt: tot dan geen trainer aan een klant koppelen zonder betaling per bank.
- **Factuur voor de partner (31 dec 2026, lokaal gebouwd, nog niet gepusht, niet getest met een echte betaling):** na een betaalde Mollie-betaling stuurt de webhook een factuur per mail (`lib/factuur-versturen.ts`, berekening en tekst in `lib/factuur.ts`). De partner kan hem bekijken en afdrukken op `/factuur/[id]` (achter login). Op `/admin/betalingen` staat per betaalde betaling de stand van de factuur en een knop "Factuur sturen" (`/api/betalingen/factuur`). Kwijtgescholden betalingen krijgen geen factuur. Het betaalde bedrag geldt als inclusief btw; de factuur rekent terug.
  - **Database aangepast op 31 dec 2026:** `sql/facturen.sql` (kolommen `factuurnummer` en `factuur_verstuurd_op` op `betalingen`, tabel `factuur_teller`, functie `geef_factuurnummer`: doorlopend per jaar, zonder gaten). Getest met een teruggedraaide proef: nummers 2027-0001 en 2027-0002, zelfde betaling krijgt hetzelfde nummer, onbetaald en bezoeker worden geweigerd.
  - **Er gaat geen factuur weg zolang in `lib/juridisch.ts` ontbreken:** KvK-nummer, adres en btw-nummer (of `btwVrijgesteld: true` bij de kleineondernemersregeling). Boekhouder laten bevestigen: btw-tarief, incl. of excl., en of de KOR geldt.
  - **Nog doen:** het adres van de partner staat niet op de factuur (we slaan alleen de plaats op); bij aanmelden uitvragen.
- **Aanmelden partners (31 dec 2026):** bij de VOG staat een link naar Justis (`VOG_AANVRAGEN_URL` in `lib/partnertypen.ts`) en een vinkje "Mijn VOG is aangevraagd". De aanmelding blijft dan onvolledig (reden "VOG is in aanvraag"): niet automatisch toegelaten en dus niet voorgesteld aan klanten, tot Dirk de VOG per mail heeft en zelf toelaat. Nasturen gaat per mail naar `HULP_EMAIL`; er is nog geen uploadpagina voor achteraf. Nieuw los veld "Website" bij alle vijf beroepen; aanklikbaar op `/admin/aanmeldingen`.
- **Besluiten Dirk (31 dec 2026):** "Voor trainers" staat niet meer in menu en voettekst; `/word-partner` bestaat nog en is alleen bereikbaar via de uitnodigingslink. Een trainer die al via Blijf Sterk werkt, krijgt bij een nieuwe aanvraag voorrang op nieuwe trainers (nog handwerk van Dirk; meenemen als de zoek-agent wordt gebouwd). In het trainer-dashboard staat bij een betaalde afrekening nu een link naar de factuur.
- **Bevestigingsmail en menu (31 dec 2026, lokaal):** het formulier op `/trainer-zoeken` gaat nu via `/api/trainer-aanvraag` (slaat op met de bezoekerssleutel, stuurt daarna de bevestiging via `stuurMail`, met kopie (cc) naar `POSTVAK_EMAIL` = info@blijfsterk.nl in `lib/admin.ts`; hooguit 2 per adres per dag). Tekst op één plek: `bevestigingTekst` in `lib/trainer-aanvragen.ts`. Zolang Resend niet werkt gaat er niets weg; op `/admin/trainer-aanvragen` staat daarom per aanvraag "Bevestiging openen in mijn mailprogramma". "Hulp" staat niet meer in het menu (wel in de voettekst).
- **Trainer-dashboard nieuwe werkwijze (31 dec 2026, code lokaal; database aangepast op 31 dec 2026 en getest met een teruggedraaide proef):** `sql/voorstellen.sql` (tabel `aanvraag_voorstellen`, kolommen `intro`/`kennismaking_prijs`/`website` op `trainers`, functies `mijn_voorstellen`, `neem_kennismaking_aan`, `wijs_kennismaking_af`, `meld_vervolg`, `werk_mijn_profiel`). De trainer ziet naam en contact van de klant pas na aannemen én betalen; dat dwingt de database af. Dirk koppelt trainers (max 3, alleen trainers met een account) op `/admin/trainer-aanvragen` (`Voorstellen.tsx`), zet "klant koos deze" en "klant gaat door"; de afrekening van het vervolg maakt hij nog met de hand bij Betalingen. Bedragen: `TARIEVEN.kennismaking` 17,50 en `vervolg` 50, nu gerekend als EXCL. btw (`inclBtwCent`): Dirk/boekhouder moet dit bevestigen.
- **Nog niet gebouwd van stap 3:** agent die trainers zoekt en mails opstelt, voorstellen (max 3) per link aan de klant, de vraag na twee weken, betaling via Mollie (€ 17,50 en € 50), nieuwe prijzen op `/word-partner` en in de voorwaarden. Privacyverklaring noemt de aanvragen nog niet (jurist).

## Startpagina en teksten, tweede ronde (31 dec 2026, lokaal, nog niet gepusht)
- **Startpagina (`app/page.tsx`) is nu kort:** kop "Sterk blijven doe je niet alleen.", cursieve eye-opener over spierverlies, foto als brede strook (`.bs-hero-strook`), merkregel "Blijf Sterk zoekt de trainer die bij je past.", één hoofdknop met pijl (`.bs-knop-hoofd`), blok "Zo werken wij" (`WERKWIJZE`), "Waar je het voor doet" met zes blokjes. Weg: tweede knop, inleiding, "Alleen beginnen is moeilijk", "Vandaag al beginnen", oranje band en de sponsorbalk (onderdeel `SponsorBanner` bestaat nog, staat nergens).
- **Cijfer spierverlies:** "grofweg 5 tot 10 procent per tien jaar vanaf ongeveer je 40e", bron Mitchell e.a. 2012 (0,4 tot 1 procent per jaar; andere bronnen noemen meer). Nog laten nalopen door fysio/arts.
- **Namen:** menu en site zeggen "Vind een trainer" (adres blijft `/trainer-zoeken`) en "Trainingsvideo's" (adres blijft `/oefeningen`).
- **Niet meer beloven dat een mens de aanvraag leest** (besluit Dirk: dat gaat een agent doen). Wel: "Wij controleren elke trainer zelf". VOG schrijven we voor bezoekers voluit: "Verklaring Omtrent het Gedrag (VOG)".
- **`/trainer-zoeken`:** de drie blokken "Zo werkt het" zijn weg, het formulier staat direct onder de kop. Nieuw blok "Wat kost een trainer?" (`#kosten`): richtprijs € 40 tot € 90 per uur alleen, vaak rond € 25 per persoon in een groepje (dat laatste komt van losse voorbeelden). Zin "geen rechten aan ontlenen" moet de jurist nalopen.
- **Privacyverklaring herschreven** voor de open site (concept, eigen versiedatum via prop `versie` op `JuridischePagina`). Bewaartermijn aanvraag: twaalf maanden na afronding (besluit Dirk); **automatisch verwijderen is nog niet gebouwd**. De tekst noemt al AI bij het zoeken van trainers en Resend, die er nog niet zijn. Hoofdstuk 7 gaat over de proefaccounts (staan nog in de database; Dirk moet kiezen: bewaren of verwijderen). `/voorwaarden/gebruikers` is nog de oude tekst.
- **Artikelen:** twaalf nieuwe in `lib/artikelen.ts`, alle `concept: true` (staan niet live), met categorie en bronnen. Dirk moet ze nog lezen; drie stellige gezondheidszinnen afzwakken of laten nalopen.
- **Agents (alleen ontwerp, niets gebouwd):** workflow voorgelegd aan Dirk: intake-agent, zoek-agent, voorstel-agent, opvolg-agent. Geld, controle van trainers en vrijgeven van contactgegevens blijven vaste code of Dirk. Dirk keurt de voorstellen en de factuur van het vervolg goed. Mogelijk vijfde agent voor werving. Wacht op akkoord van Dirk.
- Werkwijze: laat een nieuwe opzet eerst in de chat zien; bouw pas na akkoord van Dirk.

## Robots en akkoord van de trainer (2 jan 2027, gepusht en live)
- **Akkoord trainer:** `/api/partner/aanmelden` weigert een aanmelding zonder akkoord op voorwaarden en privacy en legt datum en versie vast in `antwoorden` (`AKKOORD_SLEUTEL` in `lib/partnertypen.ts`); zichtbaar op `/admin/aanmeldingen`. Niet getest met een echte aanmelding.
- **Robots:** aanvragen en winkel-interesse lopen alleen nog via de server (`/api/trainer-aanvraag`, nieuw `/api/winkel-interesse`) met de serversleutel. Regels in `lib/bezoeker-rem.ts`: lokveld, formulier moet minstens 2 tellen open staan (`duur`), hooguit 3 aanvragen per uur per bezoeker (kolom `ip_hash`), noodrem per dag. **Lokaal werken beide formulieren niet meer** (serversleutel ontbreekt; melding 503).
- **Database, `sql/robot-bescherming.sql`:** beide delen uitgevoerd op 2 jan 2027 (kolom `ip_hash`; bezoekers kunnen niet meer rechtstreeks in `trainer_aanvragen` en `product_interesse` schrijven, gecontroleerd op de rechten). Een nieuw open formulier krijgt dus altijd een eigen route onder `/api` met de regels uit `lib/bezoeker-rem.ts`, nooit een directe insert vanuit de browser. Nog niet gedaan: één echte aanvraag op de live site (Dirk).
- `CRON_SECRET` staat sinds 2 jan 2027 in Vercel: de drie dagelijkse taken onder `/api/cron` geven zonder die sleutel 401 (gecontroleerd). De taak `/api/cron/inactief` gaf daarvoor een fout 500 (waarschijnlijk ontbreken de VAPID-sleutels of de tabel `push_subscriptions`): nog uitzoeken.
- Dirk kan zelf de bot-bescherming van Vercel aanzetten (Firewall). Geen captcha: bewaard als laatste middel.
- **Agents, besluiten Dirk 2 jan 2027 (doorloop in `claude/agenten-doorloop.html`, ook als artifact; nog niets gebouwd):** (1) trainers zoeken we pas bij een aanvraag, niet vooraf werven; (1b) een trainer met een VOG in aanvraag mag al worden voorgesteld als hij dat bevestigt: de klant ziet het en kiest zelf, wij houden bij of de VOG binnenkomt. Dit botst met de huidige code (VOG in aanvraag = niet voorgesteld) en met de tekst op de site ("eerst een VOG ... dan pas stellen wij iemand voor"): beide aanpassen bij het bouwen, jurist laten nalopen. (1c) Drie voorwaarden, in vaste code: verzekering en diploma moeten er al zijn; zolang de VOG er niet is, is de eerste afspraak niet alleen bij de klant thuis (bellen of met iemand erbij); geen VOG binnen acht weken = niet meer voorstellen. (3) Geen geld terug: komt de kennismaking er niet, dan is de trainer de € 17,50 kwijt; de opvolg-agent vraagt de klant waarom het niet doorging en dat antwoord gaat naar Dirk. Moet helder in de eerste mail aan de trainer en in de voorwaarden (jurist). (8) De trainer krijgt na betalen GEEN contactgegevens van de klant: alleen voornaam, woonplaats, wens en het gekozen moment. De klant krijgt wel naam en nummer van de trainer; berichten lopen via een eigen pagina op Blijf Sterk (link, zonder account; bestaande `lib/gesprekken.ts` ombouwen); de klant geeft nummer of adres pas zelf. Dit vervangt "naam en contact na aannemen en betalen" in `sql/voorstellen.sql` (`mijn_voorstellen`) en in de privacyverklaring. (7) Daarbij hoort een klein planbord: de trainer geeft drie momenten op, de klant kiest trainer en moment; plus een pagina met de stand voor beiden. Vaste code, geen agent. (4) Wij bellen niet en vragen geen telefoonnummer: het veld is op 2 jan 2027 van `/trainer-zoeken` gehaald (lokaal, nog niet gepusht); de kolom `telefoon` bestaat nog voor oude aanvragen. (5) Socials: Facebook, Instagram en LinkedIn; dezelfde uitspraak, eigen bijschrift per plek; TikTok en YouTube nu niet. Doelgroep heeft volgens Dirk vaak meer te besteden: toon verzorgd en rustig, kwaliteit en vertrouwen, geen koopjes. (6) Dirk keurt de berichten voor de socials per week. Opzet per agent (acht agenten: intake, zoek, voorstel, opvolg, weekplanner, statement, reactie, meet) en een voorgestelde bouwvolgorde staan in hoofdstuk 6 en 7 van de doorloop; Dirk moet de volgorde nog kiezen. (9) Besloten: in Amersfoort en omgeving is Dirk altijd een van de hooguit drie trainers; de klant ziet dat hij de oprichter is en kiest zelf; Dirk voldoet aan dezelfde eisen (VOG, verzekering, diploma) en staat pas in een voorstel als zijn certificaat binnen is; vaste code, geen agent; welke plaatsen bij "omgeving" horen is nog open.
- **Uitgangspunt Dirk (2 jan 2027), geldt voor alle agents en code:** wij schuiven geen privacygevoelige gegevens van de een naar de ander; de klant geeft zijn gegevens zelf aan de trainer, of niet. Een agent krijgt alleen wat hij voor zijn taak nodig heeft. Alles wat we doen moet duidelijk in de werkwijze op de site staan (blok "Wat gebeurt er met je gegevens", nog te schrijven).
- **Weekplanner voor de socials (2 jan 2027, lokaal gebouwd, nog niet gepusht, NIET getest met de AI):** beheerpagina `/admin/socials` (in het beheermenu als "Socials"), route `/api/socials/weekplan` (alleen beheerder, inlogbewijs verplicht), feitenbank in `lib/feitenbank.ts` (feiten met bron, doelen, goedgekeurde uitspraken, vaste weekmix, woorden die op een medische belofte wijzen). De code bepaalt de soort per dag, weigert een feit dat niet in de feitenbank staat, zet zelf de bron erbij en waarschuwt bij getallen of woorden die niet kloppen. Plaatjes tekent de browser in de huisstijl (geen beeld-AI). Het plan staat alleen in de browser van Dirk (localStorage, nog geen tabel); er wordt niets geplaatst. Model `claude-opus-5-6` met terugval op `claude-opus-4-8`; dit model vraagt 30 dagen bewaring van gegevens bij Anthropic (er gaan geen persoonsgegevens mee). **De sleutel `ANTHROPIC_API_KEY` in `.env.local` wordt geweigerd (401):** lokaal is de AI dus niet te testen; Dirk moet zelf een nieuwe sleutel lokaal zetten of het na de push op de live site proberen. Nieuwe feiten en uitspraken voegt Dirk toe in `lib/feitenbank.ts`, nooit een agent.
- **Socials, vervolg (2 jan 2027, lokaal, nog niet gepusht):** de AI-sleutel in Vercel is door Dirk vervangen en werkt. Het weekplan staat nu in de tabel `social_berichten` (aangemaakt 2 jan 2027, `sql/social-berichten.sql`; alleen de beheerder, met GRANTs en RLS), niet meer in de browser. Per bericht een dag ("Plaatsen op") en een stand (concept, goedgekeurd, geplaatst, deels geplaatst, mislukt). Dagelijkse taak `/api/cron/socials` (07:00 UTC, in `vercel.json`) plaatst goedgekeurde berichten van vandaag of hooguit twee dagen terug, hooguit tien per keer. **De socials zijn nog niet gekoppeld:** er zijn nog geen accounts. `lib/socials-plaatsen.ts` kijkt naar de sleutels (`FACEBOOK_PAGE_ID`, `FACEBOOK_PAGE_TOKEN`, `INSTAGRAM_ACCOUNT_ID`, `LINKEDIN_ORG_ID`, `LINKEDIN_TOKEN`); zonder sleutels doet de taak niets. De echte aanroepen per platform zijn bewust nog niet geschreven: eerst de accounts, dan de actuele regels van Meta en LinkedIn opzoeken, dan bouwen en echt testen. Ook nog nodig: het plaatje op een openbaar adres (Instagram vraagt dat). Besluit Dirk: goedgekeurde berichten worden vanzelf geplaatst; het plaatsen is vaste code, geen AI.
- **Agents:** Dirk wil de flows samen vaststellen aan de hand van een schema met banen (klant, agent, trainer, Dirk); stap voor stap doorlopen, daarna pas de opzet per agent.

## Openstaand (stand 11 nov 2026)
**Eerst, voor het platform echt draait**
- Commit + push van alle openstaande wijzigingen (o.a. `/api/coach`-afscherming); daarna controleren: `curl -X POST https://www.blijfsterk.nl/api/coach` zonder token moet 401 geven en de coach moet nog antwoorden.
- Mollie-account + `MOLLIE_API_KEY` in Vercel + redeploy; testen met testsleutel (aanmelden → betalen → partner zichtbaar).
- Resend instellen (account, `hulp.blijfsterk.nl`, DNS, webhook `email.received`, `RESEND_API_KEY`, `RESEND_WEBHOOK_SECRET`, `MAIL_VAN`). Stappen: `claude/klantenservice-agent.md`.
- Domein: werkt. Nog doen: test-mail van/naar `info@blijfsterk.nl`, `HULP_EMAIL` in `lib/admin.ts` omzetten. Supabase Site URL en Redirect URLs staan sinds 2 jan 2027 op `https://www.blijfsterk.nl` (plus `http://localhost:3000/**` voor de proefserver).
- `push_subscriptions` aanmaken als die er nog niet is; daarna `/admin/gezondheid` bouwen (monitoring).
- De 7 proefpartners in `trainers` op onzichtbaar zetten vóór matching opengaat.

**Daarna**
- UX-items 2, 7, 11, 12 uit `claude/ux-analyse-2026-09-22.md`.
- Notificaties bij nieuwe chatberichten (mail naar trainer, push naar gebruiker), kan op `stuurMail` in `lib/email.ts`.
- Beoordeling van de trainer na een match + automatisch op pauze na 2 slechte beoordelingen.
- Fysio's en sportmasseurs zichtbaar maken in `/matching` en bekend maken bij de aanbevelingsagent.
- Signaal naar een kind of verzorger (alleen als de oudere het zelf aanzet; wekelijks vriendelijk mailtje).
- Intro-video, LinkedIn-post (concept klaar), sponsorbrochure, abonnement-incasso.
- Privacyverklaring en voorwaarden: Resend noemen. Accounts na 2 jaar niet inloggen verwijderen (nog niet gebouwd).
- Later: groepsvormings-agent, AI-avatar-laag, SEO-agent, Blijf Sterk Score, maatjes-matching, video's achter login (privé-opslag) zodra lessen betaald product worden.

**Vóór brede lancering**
- Jurist: conceptteksten `/voorwaarden` en `/privacy` laten nakijken (beleidskeuzes staan in `claude/status.md`, sessie 13 okt), daarna `JURIDISCH_CONCEPT` op false en KvK/rechtsvorm/adres invullen in `lib/juridisch.ts`. Bedragen "incl. btw" bevestigen met de boekhouder.
- Fysiotherapeut/sportarts: oefeningen en de vragen per beroep laten nalopen. Massa-uitnodiging aan trainers pas na oordeel van de jurist en in kleine groepen.
- Registratienummers NL Actief/EREPS worden niet geverifieerd (geen API): steekproef door Dirk.
