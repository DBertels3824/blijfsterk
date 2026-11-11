# Blijf Sterk — instructies voor Claude Code

Dit is het enige document dat je bij de start van een sessie moet lezen.
Wat er allemaal gebouwd is, staat hieronder in het kort. De volledige geschiedenis per sessie staat in `claude/status.md` (archief, alleen lezen als je iets wilt opzoeken).

## Wat dit is
Blijf Sterk is een platform voor 55-plussers die thuis sterk willen blijven.
Gratis voor gebruikers. Dirk (de eigenaar) is ook "Dirk, je virtuele coach" in de app.
Inkomsten komen van trainers, sportscholen en sponsors.

Live: https://blijfsterk.vercel.app. Domein `blijfsterk.nl` is op 15 okt in Vercel gezet (hoofdsite `https://www.blijfsterk.nl`, DNS bij Yourhosting). Doorwerking en de omzetting van `vercel.app` in de code zijn nog niet bevestigd.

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
Doelgroep 55+: grote letters, één hoofdknop per scherm, geen afleiding.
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
- **Beslissingen die Dirk nog moet nemen:** zie sectie 8 van het korte coach-voorstel en sectie 9 van het proef-voorstel. Vraag er niet naar tenzij het ter zake doet.

## Documenten in `claude/`
- `partnerplan-trainers-sponsors.md` — verdienmodel, toetsing, matchflow, werving.
- `ux-analyse-2026-09-22.md` — UX-punten voor 55+; welke gedaan, welke open.
- `klantenservice-agent.md` — hulp-assistent en e-mail.
- `autonomie-check-2026-10-13.md` — wat het platform nog niet zelf kan.
- `voorstel-virtuele-coach-sessies.md` (kort) en `…-uitgebreid.md`; `voorstel-proef-zonder-account.md`.
- `status.md` — sessielogboek tot 5 nov 2026 (archief).
- Los in de projectmap: `blijfsterk-coach-ontwerp.pptx` (15 slides, nog niet door Dirk bekeken).

## Openstaand (stand 11 nov 2026)
**Eerst, voor het platform echt draait**
- Commit + push van alle openstaande wijzigingen (o.a. `/api/coach`-afscherming); daarna controleren: `curl -X POST https://blijfsterk.vercel.app/api/coach` zonder token moet 401 geven en de coach moet nog antwoorden.
- Mollie-account + `MOLLIE_API_KEY` in Vercel + redeploy; testen met testsleutel (aanmelden → betalen → partner zichtbaar).
- Resend instellen (account, `hulp.blijfsterk.nl`, DNS, webhook `email.received`, `RESEND_API_KEY`, `RESEND_WEBHOOK_SECRET`, `MAIL_VAN`). Stappen: `claude/klantenservice-agent.md`.
- Domein: DNS-doorwerking controleren (`Resolve-DnsName blijfsterk.nl -Type A -Server 8.8.8.8` moet `216.198.79.1` geven), in Vercel Refresh, test-mail van/naar `info@blijfsterk.nl`. Daarna `vercel.app` vervangen in code (o.a. `SITE` in `scripts/maak-uitnodigingslinks.mjs`), `HULP_EMAIL` in `lib/admin.ts` omzetten, en Supabase Site URL + Redirect URLs aanpassen (Dirk).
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
