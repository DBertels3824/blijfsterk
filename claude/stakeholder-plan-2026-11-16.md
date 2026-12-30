# Blijf Sterk — stakeholderreview en plan (16 nov 2026)

**Dit is een plan. Er is niets gebouwd, niets in code of database gewijzigd en niets gecommit.**
15 perspectieven hebben de code en de documenten gelezen (alleen lezen), in twee rondes: eerst elk zijn eigen blik, daarna een reactie op alle anderen.
Wat de agents over de app zeggen is zoveel mogelijk in de code teruggezocht, maar niet alles is door een tweede persoon gecontroleerd. Zie hoofdstuk 10 voor wat nog onzeker is.

## 1. De conclusie in tien regels

1. **De kern klopt.** Gebruikers gratis, partners betalen, chat pas na betaling. Geen perspectief wil dat omgooien.
2. **Het platform is nog niet klaar voor de eerste echte gebruiker.** Niet door gebrek aan functies, maar door veiligheid, eerlijkheid en beheer.
3. **Alle 15 zijn het eens over één poort.** Vóór de eerste echte gebruiker: toestemming bij de gezondheidsvragen, een vaste alarmtekst bij klachten, zachtere claims, twee open routes dichtzetten, eerlijke teksten (computerprogramma, wie betaalt), en een verwijderroute.
4. **Er is geen enkele plek waar het geld verdiend wordt zonder bewijs.** Er zijn 0 aanmeldingen, 0 betalingen, 0 gesprekken (stand 13 okt). De grootste ongetoetste aanname is hoeveel gebruikers een trainer kiezen.
5. **Daarom: één kleine pilot in één regio.** Niet 7681 trainers mailen, niet sponsors zoeken, niet de coach uitbreiden.
6. **Dirk heeft 4 tot 6 uur per week.** Het plan is daarop gemaakt. Wat daar niet in past, valt weg of wacht.
7. **Het geldmoment van de €35 blijft bij het kiezen.** Maar met een terugbetaal- of tegoedregel, zodat een trainer niet €35 verliest op een klant die nooit komt.
8. **Meten kan, maar alleen totalen** (groepen van ongeveer 10 of meer), vrijwillig en zichtbaar in de privacytekst.
9. **Proef A en proef B uit het coach-voorstel vervallen** voor nu. De regio-pilot komt ervoor in de plaats.
10. **Wat Dirk zelf moet regelen** (jurist, fysio, KvK en rechtsvorm, verzekering, Mollie, Resend) is de echte bottleneck, niet de bouw.

## 2. De 15 perspectieven in één blik

| # | Perspectief | Wil vooral | Grootste zorg |
|---|---|---|---|
| 1 | Gebruiker 55+ | Eén duidelijke knop, veilig, vertrouwen, hulp van een mens | Geen toestemming bij gezondheidsvragen, Engelse inlogfouten, demotiverende tekst |
| 2 | Sponsor | Cijfers, merkveiligheid, regio | Medische claims naast mijn naam, geen meting, geen overeenkomst |
| 3 | Trainer | Echte klanten, eerlijke regels, bruikbaar dashboard | €35 voor een klant die afhaakt, matching is dicht, geen meldingen |
| 4 | Huisarts | Veilige intake en alarmroute | Vinkjes blokkeren niets, coach heeft geen vaste noodroute |
| 5 | Fysiotherapeut | Oefeningen nakijken, balans, screening die iets doet | Geen echte balansoefening, geen grens training/behandeling |
| 6 | Financieel model | Kostenblad, één betaalde match bewijzen | Open AI-routes, geen btw-keuze, geen factuur, gratis matches te omzeilen |
| 7 | Kind / mantelzorger | Ouder helpen zonder te controleren | Na aanmaken uit beeld, e-mailadres blijft aan het account hangen |
| 8 | Sportschool | Alleen betalen voor echte leden | Weet niet of iemand lid wordt, €35 voor niets |
| 9 | Zorgverzekeraar | Bewijs (nulmeting, nameting), alleen totalen | Eén tik "gedaan" is geen bewijs; eenmanszaak zonder vervanger |
| 10 | Gemeente en welzijn | Onafhankelijkheid, pilot in een wijk | Geen route zonder computer, commerciële druk op aanbevelingen |
| 11 | Jurist en privacy | Echte toestemming, kloppende privacytekst, verwijderroute | Tekst belooft meer dan code doet, massamail, geen rechtsvorm of verzekering |
| 12 | Techniek en beveiliging | Storing zien voordat de klant het merkt | Open routes, geen monitoring, RLS niet in `sql/`, admin = één e-mailadres |
| 13 | Groei en marketing | Meetbare funnel, vertrouwen op de landing, één regio | Kip-en-ei, geen analytics, claims, geen bewijs op de pagina |
| 14 | Dirk als eigenaar | Een kleine start die vol te houden is | Bus-factor 1, handwerk, aansprakelijkheid als eenmanszaak |
| 15 | Ouderenbond | Geen verkooptruc, eerlijk over AI en betalende partners | Geen route zonder computer, "gratis blijft zo" botst met latere betalers |

## 3. Waar alle perspectieven het over eens zijn

Dit is geen discussie meer. Dit gaat in de poort (hoofdstuk 5, fase 0).

1. **Toestemming bij de gezondheidsvragen.** In `app/intake/page.tsx` vonden gebruiker, jurist, huisarts en ouderenbond geen toestemmingstekst of vakje. De privacytekst belooft wel "uitdrukkelijke toestemming". Eén korte zin plus één vakje, met tijdstip en versie vastgelegd. Overslaan blijft kunnen.
2. **Een vaste alarmtekst in code.** Pijn op de borst, flauwvallen, een val, benauwdheid: een vaste tekst met 112 of de huisarts, los van wat het model zegt. Nu staat er alleen een algemene regel in de coachinstructies.
3. **Kort, geen lange intake.** Twee of drie ja/nee-vragen op rode vlaggen (pijn op de borst, onwel of gevallen, recente operatie of bloedverdunners). Bij "ja": geen programma, eerst huisarts. De rest later per stap.
4. **Claims zachter maken** op `/waarom-krachttraining` ("Verkleint de kans op vallen", "Verlaagt het risico op vroegtijdig overlijden" → "kan helpen", met bron). Sponsor, huisarts en fysio hebben dit zelf in de code gezien. De jurist kon "overlijden" met zijn zoekopdracht niet terugvinden: controleren (hoofdstuk 10).
5. **Twee open routes dichtzetten:** `/api/aanbeveling` en `/api/echte-trainers` hebben geen login en geen limiet. Techniek, financieel, Dirk, gemeente en de jurist hebben dit in de code bevestigd. Het kost AI- en Google-geld. `/api/aanbeveling` accepteert zelfs een eigen trainerlijst in het verzoek.
6. **De 7 proefpartners onzichtbaar zetten** vóór matching opengaat.
7. **Eerlijkheid:**
   - In de coachchat: "Ik ben een computerprogramma".
   - Op `/matching`: één zin dat partners per klant betalen en dat "aanbevolen" een computerkeuze is.
   - "Gratis, dat blijft zo" wordt "gratis voor jou als gebruiker".
8. **Geen massamail naar 7681 trainers.** Wel een kleine, persoonlijke start, met afmeldlink, zonder gegokte `info@`-adressen, en zonder naam en telefoon in de link.
9. **Sponsors, abonnement, winkel, kinderstand en coach-uitbreiding wachten** tot de pilot is geëvalueerd.
10. **Meten alleen als totalen**, groepen van ongeveer 10 of meer, vrijwillig en zichtbaar in de privacytekst.
11. **Een verwijderroute.** Tot de knop er is: een verzoek per e-mail, binnen 30 dagen afgehandeld, en dat ook zo in de tekst.
12. **Eén fysiotherapeut moet kijken** naar een gerichte subset van de oefeningen vóór de eerste gebruiker. Niet álle 12.

## 4. Waar ze het niet eens waren, en hoe het is opgelost

### 4.1 Het geldmoment van de €35
- **Standpunten.** Trainer en sportschool: pas betalen na een afspraak, proefles of lidmaatschap. Dirk, financieel en techniek: betalen vóór contact is de beveiliging tegen omzeilen. Fysio: een bestaande patiënt hoort er niet onder te vallen.
- **Waar het op uitkwam.** Bijna iedereen schoof naar hetzelfde midden. De €35 blijft bij het kiezen, de chat opent pas na betaling. Daarnaast een regel voor wie niet gekozen wordt of niet reageert.
- **Mijn voorstel.**
  1. Bij kiezen blijft staan. Eerste 2 matches per partner gratis.
  2. Terugbetaling of tegoed als de klant binnen 14 dagen niet reageert of geen kennismaking plant. In de pilot kent Dirk dit handmatig toe (kwijtschelden bestaat al). Alleen opnemen in de voorwaarden na jurist.
  3. Gratis matches tellen per KvK-nummer, niet per partner-rij (nu per `trainer_id` in `betalingen`; een tweede partner-rij of tweede KvK geeft opnieuw 2 gratis).
  4. Bestaande klant van een partner telt niet als match: partner kan dit melden, vastgelegd in de voorwaarden.
  5. De knop "proefles gehad / lid geworden" voor sportscholen komt na de pilot. Een koppeling met een ledensysteem is groot werk en niet nodig.
- **Wat niemand oplost:** na de chat kunnen ze nummers wisselen en daarna buiten het platform verder. Dit is niet te controleren, ook niet met de voorwaarden. De pilot moet laten zien hoe groot dit risico echt is.

### 4.2 Hoeveel meten?
- **Standpunten.** Sponsor, zorgverzekeraar, gemeente, marketing, huisarts: cijfers. Gebruiker, jurist, ouderenbond, kind: zo min mogelijk.
- **Mijn voorstel.**
  - In de pilot: een cookievrije teller (bezoeken, aanvragen, accounts, matches, betaalde matches). Dirk telt de rest handmatig.
  - Uitkomstvragenlijsten (kracht, valangst, eenzaamheid) pas bij een echte pilot met een verzekeraar of gemeente. Dan alleen vrijwillig, met een apart toestemmingsvakje, nul- en nameting.
  - Rapport alleen als totalen vanaf ongeveer 10 personen. De grens van 10 is een voorstel: jurist controleert.
  - Pijn- en uitvalmeldingen als totalen later, niet per persoon.
- **Eén tik "gedaan" blijft voor nu genoeg.** Geen rapport voor sponsors of verzekeraars bouwen vóór er cijfers zijn.

### 4.3 Hoe groot is de pilot?
- **Marketing:** 30 tot 50 persoonlijk uitgenodigde trainers. **Dirk:** maximaal 5 te begeleiden (4 tot 6 uur per week, daarvan ongeveer 1 uur handwerk).
- **Mijn voorstel.** In één regio: 5 actieve founding partners, ongeveer 20 gebruikers. Daarnaast mogen maximaal 10 tot 15 trainers die Dirk persoonlijk kent een uitnodiging krijgen, met afmeldlink. Dat is genoeg om te zien of de aanmeldflow werkt, zonder dat Dirk er 50 hoeft te begeleiden.
- **Doorgaan- of stopdrempels** (uit `voorstel-proef-zonder-account.md`): doorgaan bij minstens 20 aanvragen en 1 betalende partner. Dirk bevestigt of dat de goede getallen zijn.
- **Regio kiezen:** nog niet besloten. Dit is een keuze van Dirk (hoofdstuk 9).

### 4.4 Betaalt er iemand in de pilot?
- **Dirk:** geen Mollie in de pilot, alleen kwijtschelden. **Financieel:** juist één betaalde match end-to-end bewijzen, dat is de kernaanname.
- **Mijn voorstel.** Begin met de Mollie-testsleutel. Zodra de flow werkt, zet de laatste stap van de pilot één echte betaalde match. Pas als dat lukt is er bewijs dat het verdienmodel werkt. Dat vraagt dat Dirk het Mollie-account en de sleutel zelf aanmaakt (en een btw-keuze van de boekhouder, zie 7).

### 4.5 De intake: kort of grondig?
- Huisarts en fysio willen scherper vragen. Gebruiker wil juist korter. Alle drie zijn het eens over **twee lagen**: nu drie rode-vlag-vragen, de rest van de vragen per stap later. Een vinkje blokkeert het gebruik niet, maar geeft een rustigere set en een duidelijke tekst. De rustigere set is een kleine aanpassing in `lib/weekschema.ts` en de oefeningenselectie. Fysio bepaalt welke oefeningen erin zitten.

### 4.6 Het coach-voorstel en de trainers
- Trainer: de coach moet doorsturen, niet mijn werk overnemen. Financieel: de coach duurder maken (geheugen, stem, camera) pas na een gemeten kostprijs per sessie. Dirk: één proef tegelijk.
- **Mijn voorstel.** Proef A en B vervallen. Het coach-voorstel blijft in `claude/` staan als later onderdeel. De pilot kijkt ook hoe vaak de coach tot een trainerkeuze leidt, zodat de doorstroom meetbaar is. Hoe de coach doorverwijst wordt pas ontworpen als de pilot laat zien dat dat gebeurt.

### 4.7 Eerlijkheid tegenover het verdienmodel
- Ouderenbond, gemeente en jurist willen dat het gezegd wordt. Trainer en Dirk hebben er geen bezwaar tegen. Geen perspectief ziet hier een echte botsing.
- **Open punt.** Gaat het coach-abonnement (voorstel) of een betalende verzekeraar de belofte "gratis, dat blijft zo" breken? Daarom: "gratis voor jou als gebruiker, oefeningen en coach blijven gratis; extra betaalde diensten staan vooraf duidelijk beschreven".

## 5. Het plan in drie fasen

Schattingen van bouwgrootte zijn van de agents en van mij: klein = uren, middel = dagen, groot = een week of meer. Dit zijn schattingen, geen metingen.

### Fase 0 — De poort: vóór de eerste echte gebruiker

**A. Techniek en beheer** (Claude bouwt, Dirk geeft akkoord per stuk)
| # | Wat | Bouw | Wie |
|---|---|---|---|
| A1 | `/api/aanbeveling` en `/api/echte-trainers`: login verplicht, limiet, trainerlijst uit de database in plaats van uit het verzoek | klein | Claude |
| A2 | De 7 proefpartners op `zichtbaar = false` (databasewijziging) | klein | Claude, na akkoord |
| A3 | Controle in Vercel en Supabase: `CRON_SECRET`, `SUPABASE_SERVICE_ROLE_KEY`, e-mailbevestiging aan (nodig voor de koppeling aan partners op e-mailadres) | klein | Dirk |
| A4 | Tabel `push_subscriptions` aanwezig? Zo niet, de migratie uitvoeren | klein | Claude, na akkoord |
| A5 | Dagelijkse gezondheidscheck met één melding (e-mail of push) bij een storing. Geen volledige `/admin/gezondheid` nodig | middel | Claude |
| A6 | `sql/` aanvullen met RLS en GRANTs van de zes tabellen die er niet in staan (`profiles`, `trainers`, `betalingen`, `gesprekken`, `berichten`, `trainer_kandidaten`) en nalopen. De admin-pagina's controleren de rol alleen in de browser: de echte bescherming is RLS. `trainer_kandidaten` bevat 6995 e-mailadressen van derden | middel | Claude schrijft, tweede persoon of jurist kijkt mee |
| A7 | Limiet op `/api/partner/aanmelden` (nu alleen honeypot, uploads van 8 MB) en een totaalrem op de hulp-chat | klein | Claude |
| A8 | `match/kies`: geen dubbele openstaande betalingen bij dubbel klikken; gratis matches per KvK tellen | klein | Claude |

**B. Veiligheid en gezondheid**
| # | Wat | Bouw | Wie |
|---|---|---|---|
| B1 | Toestemmingstekst en vakje voor de gezondheidsvragen, met tijdstip en versie opgeslagen | klein tot middel | Claude (tekst met jurist) |
| B2 | Drie rode-vlag-vragen in de intake. Bij "ja": rustigere set en een duidelijke tekst "eerst huisarts". Vinkje blokkeert niet | middel | Claude, vragen en set met fysio |
| B3 | Vaste alarmtekst in de coach (en de hulp-chat): pijn op de borst, flauwvallen, val, benauwdheid → stop, 112 of huisarts. Los van het model, in code | middel | Claude |
| B4 | Claims op `/waarom-krachttraining` zachter en met bron; hero: "persoonlijk advies over voeding" nalopen | klein | Claude, fysio kijkt |
| B5 | Fysio controleert een subset van de oefeningen (marcheren, stoel-squat, kuitheffingen, bekkenlift volgens zijn voorstel) en de veiligheidsteksten; de rest blijft "in controle" of valt weg. Vloeroefeningen (vogel-hond, plank) duidelijk als optioneel | geen bouw | Dirk regelt de fysio |
| B6 | Coachchat: "Dit is een computerprogramma" in het begin | klein | Claude |

**C. Eerlijkheid en gebruik**
| # | Wat | Bouw | Wie |
|---|---|---|---|
| C1 | `/matching`: één zin over wie betaalt en wat "aanbevolen" betekent | klein | Claude |
| C2 | Teksten: "gratis voor jou als gebruiker" in plaats van "gratis, dat blijft zo" | klein | Claude, jurist kijkt |
| C3 | Nederlandse inlogfouten (nu `error.message` rechtstreeks, bijv. "Invalid login credentials") | klein | Claude |
| C4 | Intake: de opslag (`upsert`) controleert nu niet op fouten; antwoorden kunnen verloren gaan | klein | Claude |
| C5 | Weekschema-tekst "Dit gaat deze week niet meer lukken" → vriendelijk, geen rode tegel | klein | Claude |
| C6 | Startkaart voor helpers: wat gebeurt er met mijn e-mailadres, hoe draag ik het account over, hoe reset de ouder het wachtwoord. Tekst, geen code | klein | Claude schrijft |
| C7 | Eigen logo uit de sponsorbanner (`lib/sponsors.ts`) | klein | Claude |
| C8 | Cookievrije teller | klein | Claude, toolkeuze door Dirk |

**D. Juridisch en bedrijf** (vooral Dirk en de jurist)
| # | Wat | Wie |
|---|---|---|
| D1 | KvK en rechtsvorm bepalen en invullen in `lib/juridisch.ts` (nu leeg). Overweeg met jurist of een eenmanszaak hier genoeg is | Dirk met jurist |
| D2 | Verzekering voor Dirk zelf (aansprakelijkheid): nergens gevonden, controleren | Dirk |
| D3 | Privacytekst gelijktrekken met wat de code doet. Nu belooft hij: coachberichten bewaard, accounts na 2 jaar opgeruimd, verwijdering binnen 30 dagen. De eerste twee zijn niet gebouwd of niet gevonden. Resend nog niet genoemd | jurist en Claude |
| D4 | Verwerkersovereenkomsten: Anthropic, Supabase, Vercel, Mollie, Resend | Dirk |
| D5 | Klachten-mailadres met reactietermijn en een vervanger die meeleest | Dirk |
| D6 | Verwijderverzoeken per mail binnen 30 dagen; dit in de tekst zetten | Dirk |
| D7 | Voorwaarden voor partners: terugbetaalregel, bestaande klant, gratis matches per KvK | jurist |

**E. Zelf regelen door Dirk** (staat al in `CLAUDE.md`, blijft nodig)
- Mollie-account en `MOLLIE_API_KEY` in Vercel (+ redeploy).
- Resend-account, DNS voor `hulp.blijfsterk.nl`, sleutels in Vercel.
- Domein: DNS-doorwerking controleren, `vercel.app` vervangen door `https://www.blijfsterk.nl`, Supabase Site URL aanpassen.
- Commit en push van alles wat openstaat, daarna de controle op `/api/coach`.

**De poort is open als:** A1, A2, A3, B1 tot B4, B5 (subset), B6, C1, C2 en D1 tot D3 klaar zijn. De rest uit fase 0 mag in de eerste weken van de pilot afgerond worden, behalve de verzekering (D2) en het eerlijke privacybeleid (D3): die zijn voorwaarden voor de pilot.

### Fase 1 — De pilot (ongeveer 8 tot 12 weken)

**Opzet:** één regio, 5 founding partners (eerste 2 matches gratis), ongeveer 20 gebruikers, handmatig begeleid door Dirk. Dirk beslist welke regio en welke trainers.

| Stap | Wat |
|---|---|
| 1 | Persoonlijke uitnodigingen aan 10 tot 15 trainers uit Dirks eigen netwerk of uit `trainer_kandidaten` (alleen adressen die op hun site stonden, geen gegokte adressen). Afmeldlink. Geen naam en telefoon in de uitnodigingslink |
| 2 | 5 partners toelaten, handmatig begeleid. Fysio's: BIG-controle door Dirk |
| 3 | Matching alleen openen voor de pilotregio |
| 4 | Gebruikers werven via huisartsen, fysio's, KBO en ANBO, bibliotheek en kinderen. Papieren startkaart met telefoonnummer. Dit is een hulpmiddel, geen groot programma |
| 5 | Mollie met testsleutel; daarna één echte betaalde match als eindtest |
| 6 | Meldingsmail bij een nieuw chatbericht aan de trainer (nodig, anders haakt de eerste klant af) en klantnaam en doel zichtbaar in het trainerdashboard na betaling |
| 7 | Knop "verwijder mijn account" en gegevens opvragen (zelfbediening). Daarna gegevens van gebruikers in totalen |
| 8 | `listUsers` met paginering (stopt nu bij 1000 gebruikers) |
| 9 | Balansoefeningen (1 tot 2, staand naast een stoel) en zonder-gewichten-alternatieven, door de fysio goedgekeurd. Weekopbouw in weken |
| 10 | Tweede beheerder of een overdrachtsmap, zodat de hulp-chat en BIG-controles niet stilvallen als Dirk uitvalt |
| 11 | Evaluatie op vaste drempels (zie hieronder) |

**Meetpunten** (Dirk telt handmatig of via de cookievrije teller):
- bezoekers, aanvragen, accounts;
- aantal gekozen matches, aantal betaalde matches, aantal die niet reageerden;
- hoeveel gebruikers de coach gebruiken en hoe vaak daarop een trainerkeuze volgt;
- AI-berichten en kosten per maand;
- uren handwerk per week van Dirk.

**Stop of door:** doorgaan bij minstens 20 aanvragen en 1 betalende partner (uit het proef-document; Dirk bevestigt). Succescijfer voor de financiële kant: betaalde matches per 100 actieve leden.

### Fase 2 — Later, pas na evaluatie
- Sponsors (pas bij duizenden actieve leden per regio; sponsorvoorwaarden en regio-uitsluiting).
- Rapport voor verzekeraars en gemeenten, nul- en nameting met erkende vragenlijsten (kracht, valangst, eenzaamheid), alleen met toestemming.
- Coach-uitbreiding: geheugen, stem, camera, coach-sessies. Pas na gemeten kostprijs per sessie.
- Partnerabonnement (€29) en incasso: levert weinig op (breakeven pas bij meer dan 2 matches per maand, schatting van financieel).
- Cadeau van kinderen, wekelijks signaal aan een kind (alleen als de ouder het zelf aanzet), kinder-landingspagina.
- Groepjes in de wijk, online groepsles, partner-dashboard met agenda en groepslessen.
- Sportschool: knop "proefles gehad / lid geworden" en 55+-profiel.
- Winkel-app, SEO-programma, intro-video, betaalde advertenties.
- Massa-uitnodiging aan trainers, pas na oordeel van de jurist.
- CI en tests, modelnaam instelbaar (nu hard in de code), herhaalde BIG-controle.

## 6. Dirk: tijdsplanning

Dirk heeft realistisch 4 tot 6 uur per week, waarvan een uur handwerk in de pilot. Dat betekent:
- Fase 0 bestaat vooral uit bouwwerk van Claude en regelwerk van Dirk. **Mijn grove schatting:** het bouwwerk past in een paar sessies, het regelwerk (jurist, fysio, KvK, verzekering) is de lange pool en hangt van derden af. Reken daarom op weken, niet dagen. Dit is een schatting.
- Eén ding tegelijk. Dirk heeft zelf gezegd: proef A en B vervallen, alleen de pilot.
- De uren zijn de beperking. Wat niet in 4 tot 6 uur past, blijft in fase 2.

## 7. Geld, btw en kosten

Alle prijzen hieronder zijn aannames van het financiële perspectief uit het hoofd, niet uit bestanden. Controleren vóór je erop stuurt.

- **Tarieven staan in `lib/juridisch.ts`:** €25 inschrijfgeld, €35 per match (eerste 2 gratis), €29 per maand abonnement (nog niet gebouwd).
- **Coachkosten:** ongeveer €0,01 per bericht. Een actieve gebruiker met 40 berichten per maand kost ongeveer €0,50. Het plafond (60 per dag) is ongeveer €22 per gebruiker per maand, maar dat is een plafond, geen verwachting. 1.000 gebruikers met 30% actief: ongeveer €150 per maand. 10.000: ongeveer €1.500 per maand.
- **Vaste kosten:** ongeveer €60 tot €100 per maand (Vercel, Supabase, domein). Break-even is vooral Dirks eigen tijd, niet techniek.
- **De noodrem van 2000 berichten per dag** staat in een omgevingsvariabele. Bij veel gebruikers sluit hij gewone gebruikers buiten. Meeschalen is een kleine aanpassing.
- **Btw:** in de voorwaarden staat "inclusief btw, voor zover verschuldigd", maar de code rekent een vlak bedrag af. De boekhouder moet dit bevestigen. Er worden nog geen facturen gemaakt, terwijl de voorwaarden ze beloven.
- **Grootste ongetoetste aanname:** hoeveel gebruikers een trainer kiezen. 200 matches per maand zou bij 5% conversie ongeveer 4.000 actieve gebruikers vragen (aanname). De pilot meet dit.

## 8. Risico's en wat nog kan misgaan

| Risico | Wat helpt |
|---|---|
| Gezondheidsincident bij een gebruiker (val, pijn op de borst) | B1 tot B6, fysio-check, vaste alarmtekst, geen medische claims, verzekering voor Dirk |
| Privacy-klacht of datalek | B1, D3, D4, A6 (RLS), geen gezondheidsdata naar partners (alleen voornaam, plaats, doelen) |
| Stille storing (geen monitoring) | A5, A3, A4 |
| AI-kosten lopen op door misbruik | A1, A7, noodrem meeschalen |
| Partners krijgen geen klanten en haken af | Kleine pilot, uitgelegd verwachtingenmanagement ("geen garantie" staat al in de voorwaarden), meldingsmail, doorstroom meten |
| De €35 wordt omzeild na de chat | Meten in de pilot hoe groot dit is; terugbetaalregel; later eventueel partnerabonnement en "aanbevolen"-badge als terugkerend verdienmodel |
| Dirk valt uit (bus-factor 1) | Tweede beheerder of overdrachtsmap, alle sleutels op één plek bij een tweede persoon (niet in de chat) |
| Aansprakelijkheid is privé bij een eenmanszaak | D1 en D2 met een jurist |
| Gezichtsverlies bij sponsors of verzekeraars als de claims te sterk zijn | B4, geen sponsors voor de pilot |
| Massamail tegen de regels | Geen massamail; kleine persoonlijke start |

## 9. Beslissingen voor Dirk

Elke keuze heeft mijn advies. Zeg per nummer ja, nee of "anders".

1. **Geldmoment €35:** blijft bij kiezen, met terugbetaling of tegoed als de klant na 14 dagen niet reageert (in de pilot handmatig). Akkoord?
2. **Gratis matches per KvK-nummer** in plaats van per partner-rij. Akkoord?
3. **Omvang van de pilot:** één regio, 5 partners, ongeveer 20 gebruikers, plus 10 tot 15 persoonlijke uitnodigingen. Akkoord, of liever kleiner of groter?
4. **Welke regio?** Jij kent de trainers en het netwerk.
5. **Doorgaan- of stopdrempel:** minstens 20 aanvragen en 1 betalende partner. Akkoord?
6. **Mollie in de pilot:** testsleutel eerst, en één echte betaalde match als laatste stap. Dat vraagt dat jij het Mollie-account en de sleutel aanmaakt. Akkoord?
7. **Welke fysiotherapeut** kijkt naar de subset van oefeningen en de vragen?
8. **Wie doet de juridische check** (concepttekst, rechtsvorm, verzekering, verwerkersovereenkomsten)?
9. **Proef A en B uit het coach-voorstel laten vervallen** en vervangen door deze pilot. Akkoord?
10. **Uitnodigen van trainers:** alleen adressen die op hun eigen website stonden, geen gegokte `info@`-adressen, met afmeldlink. Akkoord?
11. **Wat ik als eerste mag bouwen na jouw akkoord:** A1 (twee open routes dichtzetten), A2 (proefpartners onzichtbaar), B3 (alarmtekst), B6 en C1 (eerlijke zinnen). Dit zijn de kleinste en meest voor de hand liggende stappen.

## 10. Wat niet zeker is

- De agents hebben de code gelezen en in ronde 2 elkaars bevindingen deels zelf gecontroleerd (de open routes en de claims). Niet alles is door een tweede persoon bevestigd.
- **Claims op `/waarom-krachttraining`:** sponsor, fysio en huisarts zeggen dat daar "Verkleint de kans op vallen" (regel 15) en "Verlaagt het risico op vroegtijdig overlijden" (regel 30) staan. De jurist vond "overlijden" met zijn zoekopdracht niet letterlijk en de hero-tekst "persoonlijk advies over voeding" is niet door een tweede perspectief bevestigd. Controleren vóór aanpassing.
- **Tabel `voortgang`:** zorgverzekeraar vond geen definitie in `sql/`. Waarschijnlijk bestaat de tabel wel in de database, maar niet in het SQL-overzicht.
- **Alle regels van buiten** (AVG, Telecomwet, MDR, regels voor gezondheidsclaims, btw, groepsgrootte van ongeveer 10) zijn aannames, geen juridisch advies. Een echte jurist moet ze bevestigen.
- **Alle prijzen en kostenramingen** zijn aannames uit het hoofd en moeten bij de leveranciers gecontroleerd worden.
- **Aantal gebruikers en matches** is onbekend; ik heb het niet in de live database opgevraagd (de agents mochten dat niet).
- **Schattingen van bouwgrootte** zijn grof.
- **Niet beoordeeld:** de echte live site (alleen code en documenten gelezen), `.env.local`, de inhoud van de database en de videobestanden.

## 11. Bijlage: de definitieve top 3 per perspectief (uit ronde 2)

| Perspectief | Voor de eerste gebruiker | Tijdens de pilot | Later |
|---|---|---|---|
| Gebruiker | Toestemming, alarmtekst, verwijderknop, "computerprogramma"; Nederlandse fouten, intake met foutcontrole, weekschema-tekst | Balans zonder gewichten (fysio), vloeroefeningen optioneel | Telefoon of papier, intake in stappen |
| Sponsor | Claims zachter, sponsorvoorwaarden, eigen logo weg | Privacyvriendelijke teller, kwartaalrapport | Regio en uitsluiting |
| Trainer | Meldingsmail bij nieuw bericht, klantnaam en doel, duidelijke terugbetaalregel, geen dubbele gratis matches | 1 regio met 5 partners, handmatige beoordelingen | Agenda, groepslessen, abonnement, coach-doorstroom |
| Huisarts | Vaste alarmroute, toestemming met tijdstip, claims zachter | Fysio-check en balans, drie rode-vlag-vragen, rustigere set | Wachtkamerkaartje, terugkoppeling in totalen |
| Fysio | Screening die iets doet, alarmroute, claims zachter, subset door fysio | 1-2 balansoefeningen, alternatieven zonder gewichten, weekopbouw, behandelgrens in voorwaarden | Camera en herhalingen, valangstvragenlijst, herhaalde BIG-controle |
| Financieel | Open routes dicht, AI-kosten zichtbaar | 1 betaalde match end-to-end, btw, factuur, KvK-koppeling | Kostenblad, prompt-caching, één aanroep |
| Kind | Startkaart voor helpers, verwijderen en export, eerlijkheid | Opt-in signaal aan kind | Cadeau |
| Sportschool | Terugbetaalregeling, gratis matches per KvK | Knop "proefles gehad / lid geworden" | 55+-profiel, proefles in de chat |
| Zorgverzekeraar | Fysio-check, intake, claims, juridische basis (KvK, DPA, verwijderen) | Meetlaag ontwerpen, afname in pilot | Gesprek over betalen en opschalen |
| Gemeente | Veiligheid en eerlijkheid, afgeschermde aanbevelingsroute | Pilotregio met spelregels, handmatig totaalrapport | Groepjes in de wijk, toegang zonder computer |
| Jurist | Toestemming, privacytekst gelijk, DPA's, KvK en rechtsvorm | Verwijderen en export, VOG-bewaring | Massamail op schaal, aansprakelijkheid, btw |
| Techniek | Open routes dicht, RLS en GRANTs, proefpartners onzichtbaar, controle sleutels | Dagelijkse gezondheidsmelding, Mollie-test, paginering, back-upcheck, verwijderen, dubbele KvK | Aggregatie voor sponsors, tweede beheerder, CI en tests |
| Marketing | Meten zonder cookies, limieten op open routes, claims zachter, proefpartners verbergen, uitleg op `/matching` | 1 regio met 3-5 partners, regio-aanvraagformulier, persoonlijke uitnodigingen, kanalen via huisarts, KBO, bibliotheek, kinderen | Sponsors, advertenties, SEO, intro-video, App Store |
| Dirk | Open routes, proefpartners, sleutels en push, toestemming, privacytekst, claims, melding bij storing | Eén regio met 5 trainers, Mollie-test, 1 betaalde match, tweede beheerder, verwijderknop, rechtsvorm | Rapporten voor sponsors, massa-uitnodiging, abonnement, coach-sessies, winkel-app |
| Ouderenbond | Toestemming, "computerprogramma", KvK en rechtsvorm, klachtenmail, verwijderknop | Melding op `/matching`, gelabelde sponsorbanner, telefoonnummer en papieren startkaart | Onafhankelijke klachtenroute, vrijwilligers, afspraken over sponsors en verzekeraars |
