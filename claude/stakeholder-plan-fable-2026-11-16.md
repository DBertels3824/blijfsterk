# Blijf Sterk — tweede analyse op Fable 5.2 (16 nov 2026)

**Dit is een analyse. Er is niets gebouwd, niets in code of database gewijzigd en niets gecommit.**

## Hoe dit gemaakt is
- 16 rollen lazen onafhankelijk de code en de documenten: de 15 van de eerste analyse plus een **criticus**.
- Ze mochten het eerste plan (`stakeholder-plan-2026-11-16.md`) en de presentatie niet lezen. Dit is dus een echte tweede mening.
- Elke rol kreeg ook de vraag over de **oefenfilmpjes** en "wat kan weg".
- **Er is één ronde gedaan, geen tweede.** De rollen hebben niet op elkaar gereageerd. Ronde 1 kostte 62% van het blok van 5 uur; voor een tweede ronde was geen ruimte.
- De zwaarste nieuwe bevindingen heb ik zelf in de code nagelezen (hoofdstuk 2). De rest komt van de rollen en is niet door een tweede persoon bevestigd.
- De rollen zijn verzonnen voorbeeldpersonen. Hun meningen zijn rolspel, geen interviews. Regels van buiten, prijzen en percentages zijn aannames.

## 1. Het oordeel in het kort
1. **15 rollen zeggen "alleen als…". De sponsor zegt over sponsoring: "nee, nu niet".** Niemand zegt ja.
2. **De toon is scherper dan in de eerste analyse.** Die zei: maak het veilig, doe dan een pilot. Deze zegt: **verkoop eerst, bouw daarna.** Er is voor schaal gebouwd, terwijl er nog geen klant is.
3. **Er kan nu geen euro binnenkomen.** Mollie staat uit, KvK en rechtsvorm zijn leeg, matching is dicht, en de eerste twee matches per partner zijn gratis.
4. **De rekensom van het partnerplan klopt intern niet.** Jaar 1: 40 matches per maand = 480 per jaar, bij 300 trainers. Die krijgen samen 600 gratis matches. De omzet uit matches kan dus bijna nul zijn.
5. **De veiligheid rust op ingeklapte tekst.** De risicocheck verandert niets aan wat iemand ziet, en de coach stuurt iedereen direct naar de oefeningen.
6. **De doorslaggevende aanname is bij bijna iedereen dezelfde:** een trainer betaalt €35 vooraf voor een klant die hij niet kent, en een oudere blijft zonder mens weken oefenen. Beide zijn te toetsen zonder iets te bouwen.

## 2. Wat deze analyse vond dat de eerste miste

**Door mij in de code nagelezen (klopt met de code; niet getest tegen de database of Mollie):**

| # | Bevinding | Waar |
|---|---|---|
| 1 | **De trainerlijst is te beschadigen.** De aanmeldroute vraagt geen login. Met een partnernummer in het formulier wordt die kandidaat op "aangemeld" gezet en zijn e-mailadres overschreven. Nummers lopen op vanaf BS-10001. | `app/api/partner/aanmelden/route.ts:112-114` |
| 2 | **Betaald en toch onzichtbaar.** Elke klik op betalen overschrijft het Mollie-nummer. Betaalt de partner in een eerder tabblad, dan vindt de webhook geen rij en antwoordt toch "ok". | `app/api/betalingen/start/route.ts:52-55`, `webhook/route.ts:30-51` |
| 3 | **Rekening blijft staan.** Kiest een gebruiker een andere partner, dan wordt de oude match gewist, maar de openstaande €35 niet. Nog eens kiezen maakt een tweede open rij. | `app/api/match/kies/route.ts:31, 60-73` |
| 4 | **Gratis matches zijn op te maken.** Elke ingelogde gebruiker die een partner kiest, verbruikt een gratis match en opent direct de chat. Eén nepaccount kan dat bij elke partner doen. | `app/api/match/kies/route.ts:51-57, 76-78` |
| 5 | **Het lek zit vóór de betaling.** `/matching` toont de volledige naam of praktijknaam, en haalt alle velden van de partner op. Het partnerplan zegt "alleen voornaam en plaats". | `app/matching/page.tsx:79, 292` |
| 6 | **Beoordelen kan zonder match.** Het reviewformulier schrijft rechtstreeks, zonder controle op een match in de schermcode. | `app/matching/page.tsx:365-367` |
| 7 | **Een belofte die nu niet waar is:** "Na betaling sta je op het platform en kunnen gebruikers je kiezen." Matching is dicht. | `app/components/PartnerBetalingen.tsx:118` |
| 8 | **De coach stuurt iedereen direct aan het oefenen:** "verwijs me meteen naar de oefeningenbibliotheek om vandaag te beginnen". Ook wie hartklachten aanvinkte. | `app/api/coach/route.ts:81` |
| 9 | **"Dirk leest mee"** staat ook op de gesprekspagina's zelf, tegenover "Wij lezen niet routinematig mee" in de privacytekst. | `app/gesprekken/[id]/page.tsx:116`, `app/gesprekken/page.tsx:68` |
| 10 | **Een cirkel:** de coach mag geen oefening noemen en stuurt naar de bibliotheek; de bibliotheek zegt "Vraag het Dirk". | `app/oefeningen/page.tsx:160` |
| 11 | **Cron-routes staan open als `CRON_SECRET` ontbreekt.** | `app/api/cron/inactief/route.ts:29`, `opschonen/route.ts:12` |
| 12 | **"Dat is alles"** in de uitnodiging, gevolgd door KvK, uploads en vragen. | `app/word-partner/page.tsx:205` |

**Van de rollen, niet door mij nagelezen:**
- **Fysio's betalen en zijn onvindbaar.** `/matching` kent alleen trainer, voedingsdeskundige en sportschool.
- **Ingelogde leden zien de sponsor nooit.** De banner staat alleen op de homepage; ingelogden worden doorgestuurd. "Komt hier uw logo?" is geen link.
- **Niemand leest de VOG.** De toetsing kijkt alleen of er een bestand is. Een lege PDF komt erdoor.
- **Geen seintje bij een aanmelding of match.** Niet aan Dirk, niet aan de trainer.
- **Geen regiofilter op `/matching`.** Iemand uit Groningen kan een trainer in Deventer kiezen.
- **Het antwoord "samen met een buurtgenoot" uit de intake wordt nergens gebruikt.** De naam van de helper ook niet.
- **In de helper-stand is "Hulp nodig bij inloggen?" verborgen.** De herinnering komt na 3, 7 en 14 dagen, terwijl de knop "als je een dag mist" belooft.
- **Het weekschema spreekt zichzelf tegen** (drie dagen te gaan op vrijdag, én minimaal één rustdag). Wie zaterdag begint, ziet meteen rood.
- **Elke klik op "Ik heb dit gedaan" telt**, ook dubbel. De intake overschrijft eerdere antwoorden. Als bewijs voor een verzekeraar is dat onbruikbaar.
- **De banden kloppen niet:** de beenheffing vraagt een lusband, het roeien een lange band; "bijvoorbeeld een deurklink" als bevestiging. Geen enkele arm- of rugoefening is zonder materiaal. (Vakoordeel: door een echte fysio te bevestigen.)
- **De databaseregels (RLS) van de kerntabellen staan niet in `sql/`.** Het verdienmodel leunt erop. Alleen te controleren in de database zelf.

## 3. Waar beide analyses het over eens zijn
- Toestemming bij de gezondheidsvragen ontbreekt; de privacytekst belooft die wel.
- Een risicovinkje doet niets. De coach heeft geen vaste alarmregel.
- De oefeningen zijn niet door een fysio beoordeeld, en dat staat ingeklapt.
- De claims op `/waarom-krachttraining` zijn te stellig.
- `/api/aanbeveling` en `/api/echte-trainers` staan open.
- "Deelnemen is gratis" opent "Welkom terug". Foutmeldingen zijn mogelijk Engels.
- Op `/matching` staat niet wie betaalt en dat "aanbevolen" een computerkeuze is.
- Geen factuur, geen btw-keuze, geen KvK. Eén beheerder, geen monitoring.
- Geen massamail naar 7.681 trainers. Begin in één regio.
- Sponsors, abonnement en coach-uitbreiding wachten.

## 4. Waar deze analyse anders uitkomt

| Onderwerp | Eerste analyse | Deze analyse |
|---|---|---|
| Volgorde | Eerst de poort (veel bouwen), dan een pilot | **Eerst met de hand toetsen of iemand betaalt en iemand blijft.** Dan pas bouwen wat nodig is |
| Inschrijfgeld €25 | Blijft | **Niet innen zolang matching dicht is** (trainer, sportschool). Je belooft zichtbaarheid die er niet is |
| Gratis matches | Per KvK tellen | **Terug naar één, of alleen de eerste 20 partners** (financieel). Anders is de omzet in jaar 1 bijna nul |
| Partnertypen | Vijf | **Begin met één: trainers** (criticus, eigenaar, trainer) |
| Fysio | Partner én controleur | **Kies:** betalende klant of onafhankelijke controleur. Niet allebei |
| Gezondheidsvragen | Toestemmingsvakje erbij | **Of helemaal niet opslaan** (jurist): de coach krijgt toch alleen ja of nee |
| Doelgroep | 55-plusser | **Kies:** de fitte 55-plusser, of de 80-jarige die door een kind wordt aangemeld. De app is het eerste, de helper-stand belooft het tweede |
| Sponsoring | Later | **Uit de rekensom halen.** De break-even leunt erop, maar er is niets te leveren |
| Oefeningen achter login | Vaste regel | **Eén oefening open** om te delen (marketing, gebruiker). Botst met de vaste regel: keuze voor Dirk |
| Lokaal gratis aanbod | Niet genoemd | **Mag een gratis beweeggroep naast betalende partners staan?** (gemeente) |

## 5. De oefenfilmpjes

**Feiten uit de code (door meerdere rollen gezien):**
- Alle 12 oefeningen hebben een video. Samen 3,9 MB.
- Ze spelen vanzelf, in een lus, zonder geluid en zonder pauzeknop. Alle twaalf tegelijk op één pagina.
- De stappen en de veiligheidstip zitten ingeklapt achter "Zo doe je het".
- De zinnen "nog niet beoordeeld door een fysiotherapeut of sportarts" en "volg voor de precieze uitvoering altijd de geschreven stappen" zitten achter "Lees meer".
- Eén video toont maar één kant (met een waarschuwing).
- De bestanden zijn zonder login op te vragen.
- Valt een bestand weg, dan ziet de gebruiker een leeg vlak.

**Wat een filmpje moet doen, per rol:**

| Rol | Eis |
|---|---|
| Gebruiker | Laten zien waar ik me vasthoud, hoe ver, hoe langzaam, wanneer ik stop. Met stem of tekst in beeld. Eén tegelijk |
| Helper | Mij vervangen als ik weg ben: één oefening per scherm, pauze, gesproken uitleg |
| Fysio | Veilige beginhouding, één langzame herhaling, beide kanten, de lichte variant |
| Huisarts | De veilige versie, met steun, met duidelijk begin en eind |
| Trainer en sportschool | Bruikbaar als huiswerk; geen fout aanleren die ik moet afleren |
| Verzekeraar en gemeente | Aantoonbaar goedgekeurd: wie keurde, welke versie; zeggen voor wie het niet is |
| Sponsor, jurist, ouderenbond | Hetzelfde tonen als de tekst; geen schade waar een naam bij staat |
| Marketing en criticus | De reden om terug te komen en iets om door te sturen |
| Eigenaar en financieel | In één keer door de fysio komen, en lang meegaan |

**Wat er misgaat als het niet klopt:** mensen doen na wat ze zien, niet wat er staat. Wijkt het beeld af van de tekst, dan wint het beeld.

**Wat geen agent kan beoordelen:** de beeldkwaliteit en of de beweging goed wordt uitgevoerd. Dirk schreef dat hij de filmpjes niet goed vindt; wat hem tegenvalt staat nog nergens. Dat is de eerste vraag (hoofdstuk 8).

## 6. Wat stoppen of weghalen
Genoemd door drie of meer rollen:
- De **winkel** en de winkeltegel op het dashboard ("Nog niet te bestellen").
- De **sponsorbanner** met het eigen logo en "Komt hier uw logo?".
- Het **lege videoblok** op de homepage.
- Het vinkje **"Zwangerschap"** en de vragen over werk, supplementen en eiwitten in de intake.
- **Vier van de vijf partnertypen**, voorlopig.
- Het **abonnement van €29** uit teksten en rekensommen, tot het bestaat.
- De **landelijke lijst** als werkvoorraad: twintig trainers in één regio is genoeg.
- De rode tekst **"Dit gaat deze week niet meer lukken"**.

Genoemd door één of twee rollen: de agent-labels boven de antwoorden van Dirk, "Word partner" in het menu voor 55-plussers, de knie-plank en vogel-hond uit de basis, de deurklink, `/api/echte-trainers` met de bijbehorende adminpagina, het inschrijfgeld tijdens de pilot, nieuwe voorstellen schrijven.

## 7. Beslissingen voor Dirk
Dit zijn de vragen die de rollen zelf aan Dirk stelden, teruggebracht tot acht.

1. **Hoeveel uur per week heb je echt, hoeveel maanden zonder inkomen, en bij welk bedrag noem je het geslaagd?**
2. **Voor wie bouw je:** de fitte 55-plusser, of de 80-jarige met een kind erbij?
3. **Blijft de basis echt gratis** ("Dat blijft zo"), of komt er een abonnement voor leden?
4. **Wie tekent met naam en registratie voor de veiligheid?** En is die fysio dan controleur of betalende partner?
5. **Bewaar je de gezondheidsantwoorden,** of volstaat een waarschuwing op het scherm zonder opslag?
6. **Mag gratis lokaal aanbod naast betalende partners staan?**
7. **Reken je sponsors mee om quitte te draaien?**
8. **In welke ene plaats ken je één trainer en twintig 55-plussers bij naam?** Daar begint het.

## 8. Aangepast advies

**Stap 1 — vier weken, niets bouwen**
- Bel 10 tot 20 trainers in één regio. Bied één echte aanvraag aan voor €35, zonder gratis match. Tel wie ja zegt.
- Vraag via één fysiopraktijk, buurthuis of ouderenbond 10 tot 20 ouderen mee te doen met drie oefeningen zonder spullen. Bel ze na dag 2 en week 2. Tel wie in week 4 nog oefent en wie om een trainer vraagt.
- Laat één fysiotherapeut twee uur meekijken en vraag: "Mag uw naam eronder?"
- Schrijf op wat je tegenvalt aan de filmpjes.

**Stap 2 — kleine reparaties, alleen als stap 1 doorgaat**
Klein werk dat geld of gegevens kan lekken, of een belofte breekt:
- Open routes dichten: `/api/aanbeveling`, `/api/echte-trainers`, de aanmeldroute (e-mail van een kandidaat niet overschrijven), cron zonder geheim.
- Betalen en kiezen bestand maken tegen dubbel klikken; openstaande rekening opruimen bij een andere keuze.
- Databaseregels van de kerntabellen controleren en in `sql/` vastleggen.
- Teksten gelijk trekken: "Dirk leest mee", "kunnen gebruikers je kiezen", "Dat is alles", "Dat blijft zo".
- Toestemming regelen of de gezondheidsvragen schrappen; de coach niet meer "begin vandaag" laten zeggen bij een risico; een vaste alarmregel.
- "Account aanmaken" als eerste stand; Nederlandse foutmeldingen.

**Stap 3 — daarna pas**
Matching openen in één regio, met een seintje bij aanmelding en match. Eén partnertype. Mollie, KvK en factuur. De rest uit het eerste plan blijft "later".

**Stopregel** (staat al in `voorstel-proef-zonder-account.md`): wil na stap 1 geen enkele trainer betalen, dan stoppen of het model omgooien.

## 9. Vragen die alleen echte mensen kunnen beantwoorden
**Aan vijf 55-plussers:** Wat zoek je nu en vind je niet? Zou je een onbekende site je gezondheidsvragen geven? Wat zie je in het filmpje, en doe je het na of lees je eerst? Wie mag jou bellen als je stopt?
**Aan twee trainers:** Betaal je €35 voor een aanvraag van iemand die je niet kent? Ook de derde keer? Hoe kom je nu aan klanten? Welke documenten heb je al liggen?
**Aan één fysiotherapeut:** Mag uw naam onder deze twaalf oefeningen en filmpjes? Wat moet er dan anders?
**Aan Dirk zelf:** Wat valt je tegen aan de filmpjes?

## 10. Wat onzeker is
- **Eén ronde.** De rollen hebben niet op elkaar gereageerd. Botsingen zijn door de rollen zelf benoemd, niet uitgevochten.
- **Niet tegen de database of Mollie getest.** Alles in hoofdstuk 2 is uit de code gelezen. Of de database het tegenhoudt (RLS), is niet gecontroleerd.
- **Aantallen zijn oud.** "0 aanmeldingen, 0 betalingen, 0 gesprekken" is de stand van 13 oktober.
- **Rekensommen zijn aannames.** Het financiële perspectief komt op een break-even van ongeveer 81 betaalde matches per maand als Dirks tijd (10 uur per week, €50 per uur) meetelt, en op ongeveer €0,007 per coachbericht. De eerste analyse rekende met €0,012. Geen van beide is bij de leverancier gecontroleerd.
- **Wetten en vakregels** (AVG, Telecommunicatiewet, beroepscode fysio, valpreventie) zijn aannames. Een echte jurist en een echte fysio moeten ze bevestigen.
- **Het model van de rollen.** De rollen namen het model van de sessie over (Fable 5.2). Dat is niet apart gecontroleerd.
