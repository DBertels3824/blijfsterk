# Panel van belanghebbenden — opdracht voor Claude Code

Zet dit bestand in de map `claude/` van Blijf Sterk.
Zeg daarna in Claude Code: **"Lees claude/panel-opdracht.md en voer het uit."**

## Doel
Dirk is niet tevreden over hoe Blijf Sterk nu is opgebouwd.
Hij wil het systeem laten beoordelen vanuit elke belanghebbende.
Uitkomst: een korte lijst met wat anders moet, wat weg kan en wat eerst moet.

## Wat Dirk zelf dwarszit
(Dirk vult dit aan vóór de start. Eén tot drie zinnen per punt is genoeg.)

- Ik vind de oefenfilmpjes niet goed.
- …

### Extra aandacht: de filmpjes
- Elke rol zegt wat een oefenfilmpje voor hem of haar moet doen. En wat er misgaat als het niet goed is.
- Kijk waar de filmpjes staan (`lib/oefening-videos.ts`), hoe ze in het scherm worden getoond en wat er omheen staat aan uitleg.
- Let op: een agent kan bewegend beeld niet goed beoordelen. Schrijf dus geen oordeel over de beeldkwaliteit of de uitvoering van de beweging. Zet dat bij de vragen voor echte mensen.
- De samenvatting krijgt een apart kopje "Filmpjes": aan welke eisen moeten ze voldoen, per rol.

## Regels voor deze opdracht
- **Alleen lezen.** Geen code wijzigen. Geen migraties. Geen commit.
- Schrijf alleen in de map `claude/panel/`.
- Lees eerst `CLAUDE.md` en de documenten in `claude/`.
- Bekijk de echte schermen: de code in `app/` en de live site.
- Elke bevinding noemt een bewijs: een bestand, een pagina of een regel uit het verdienmodel.
- Scheid feit van aanname. Zet bij elke aanname het woord "aanname".
- Korte zinnen. Nederlands. Geen jargon zonder uitleg.

## Werkwijze
1. Start per perspectief één subagent. Laat ze tegelijk werken.
2. Geef elke subagent alleen zijn eigen rol en deze regels. Ze lezen elkaars werk niet.
3. Elke subagent schrijft één bestand: `claude/panel/<rol>.md`, maximaal één pagina.
4. Daarna leest een aparte subagent alle bestanden en schrijft `claude/panel/samenvatting.md`.
5. Leg de samenvatting aan Dirk voor. Bouw niets voordat hij kiest.

## De perspectieven

| Rol | Wie dit is | Hoofdvraag |
| --- | --- | --- |
| `gebruiker` | 55-plusser, niet handig met techniek, wil thuis sterk blijven | Kom ik binnen 2 minuten bij mijn eerste oefening? Kom ik morgen terug? |
| `helper` | Kind of verzorger die een ouder op weg helpt | Kan ik helpen zonder het over te nemen? Zie ik of het werkt? |
| `trainer` | Zelfstandige trainer met weinig tijd | Waarom zou ik €25 en €35 per klant betalen? Wanneer verdien ik dat terug? |
| `zorgprofessional` | Fysiotherapeut of sportarts | Is dit veilig? Wil ik hier mijn naam aan verbinden? |
| `sportschool` | Eigenaar van een sportschool | Levert dit leden op, of is het een concurrent? |
| `sponsor` | Marketingmanager met een budget van €250–1.000 per maand | Wat krijg ik precies? Hoeveel mensen zien mij? |
| `verzekeraar-gemeente` | Zorgverzekeraar of gemeente, afdeling preventie | Welk bewijs is er dat dit werkt? Welke cijfers krijg ik? |
| `jurist-privacy` | Jurist met kennis van de AVG en gezondheidsgegevens | Waar zit het risico? Wat mag niet live zoals het nu is? |
| `eigenaar` | Dirk als ondernemer met weinig uren | Wat levert de eerste euro op? Wat kost mij handwerk? |
| `criticus` | Iemand die dit idee wil afschieten | Waarom mislukt dit? Wie doet dit al beter? |

## Wat elke subagent oplevert
Vaste opbouw, in deze volgorde:

1. **Mijn eerste indruk** — drie zinnen.
2. **Mijn reis door het systeem** — stap voor stap, met waar ik afhaak.
3. **Top 3 problemen** — elk met bewijs en met de ernst: blokkerend, hinderlijk of klein.
4. **Wat ik mis.**
5. **Wat weg kan** — minstens één ding.
6. **Wat ik goed vind** — maximaal twee punten. Niet vleien.
7. **Mijn belangrijkste vraag aan Dirk.**

## Wat de samenvatting bevat
1. **Waar ze het over eens zijn** — problemen die drie of meer rollen noemen.
2. **Waar belangen botsen** — bijvoorbeeld: gratis voor gebruikers tegenover betalen door trainers.
3. **Wat ontbreekt in de opbouw** — rollen die het systeem nu niet bedient.
4. **Top 5 beslissingen voor Dirk** — elk met twee of drie opties en de gevolgen.
5. **Wat stoppen** — functies of voorstellen die niemand nodig heeft.
6. **Wat alleen een echt mens kan beantwoorden** — vragen om aan vijf echte gebruikers en twee echte trainers te stellen.

## Grens van deze oefening
Agents spelen een rol. Ze zijn geen echte gebruikers.
De uitkomst is een lijst met vermoedens, geen bewijs.
Punt 6 van de samenvatting is daarom verplicht.
