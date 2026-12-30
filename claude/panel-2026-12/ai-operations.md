Rol gespeeld door AI, geen echte deskundige.

## 1. Oordeel in drie zinnen

De hoofdlijn klopt: de dagelijkse mail en de sessies zijn gewone software, en agents maken alleen concepten. Maar negen agents is te veel voor vijf uur per week; zeven ervan zijn vaste controles, rekenwerk of losse klussen. En de belofte "geen agent bij de echte database" is vandaag niet waar.

## 2. Top 5 problemen

1. **Agents kunnen nu bij de echte database (blokkerend, H7.2 en H7.5).** In mijn sessie stonden koppelingen met Supabase en Vercel klaar, met schrijfrechten. Niet gebruikt. `CLAUDE.md` zegt zelf: migraties via de Supabase-tool. Geplande taken krijgen standaard alle koppelingen mee. Er is maar één database. Oplossing: een lege testdatabase, en koppelingen weg bij elke geplande taak.
2. **De dagelijkse mail kan niet veilig op de huidige code (blokkerend, H8).** De geplande routes staan open als `CRON_SECRET` ontbreekt (`app/api/cron/inactief/route.ts:28`). Iedereen kan dan een verzending starten. Alle mail deelt één daglimiet van 100 (`lib/email.ts:30`). Bij 150 leden gaat er dan geen klantmail meer uit. Afmeldlink en verwerking van onbestelbare mail ontbreken.
3. **De persoonlijke link is een sleutel (blokkerend, H3.3).** Mensen sturen mails door. Mailscanners klikken op links. Oplossing: de link herkent alleen (niveau en "Gedaan"). Voor geld of gegevens: een verse code per mail.
4. **Te veel "agents" zijn geen agents (hinderlijk, H7.3).** Of "Advertentie" en de afmeldlink erin staan, hoort in het sjabloon. Tellen doet code; een AI telt soms fout. De Cijferaar bewaakt de anderen op hetzelfde platform. Valt dat stil, dan ook de bewaker.
5. **Video past niet in de huidige opzet (hinderlijk, H3.4 en H5.1).** De twaalf clips zijn 0,2 tot 0,6 MB per stuk en staan in de map van de site. Sessies van tien minuten in drie niveaus zijn vele malen groter (aanname). Montage door een agent in de cloud is niet realistisch (aanname).

## 3. Welke agents houden, samenvoegen, schrappen

- **Houden: Klantenservice.** Geen geplande agent, maar sitecode. Hij kan twee dingen: een concept schrijven en jou waarschuwen (`app/api/klantenservice/mail/route.ts:265`).
- **Samenvoegen: Redacteur + Regelwachter.** Eén taak per week. Kan onbewaakt: een gemiste run kost niets. Leest alleen blokken en kennisbank. Schrijft alleen in jouw goedkeurlijst, met een eigen smalle sleutel. Geen web, geen database, geen mail, niet rechtstreeks in de planner.
- **Code in plaats van agent:** Sessieplanner (vaste tabel, één keer gekeurd), Linkwachter, Cijferaar (beheerpagina met vaste tellingen).
- **Script dat jij start:** Monteur.
- **Op verzoek, niet gepland:** Groeihulp. Zonder koppelingen.
- **Schrappen:** Boekhulp. De export van Mollie en Bol volstaat (aanname).

Resultaat: één geplande agent, pas in fase 2. In de proef: geen.

## 4. Bouwlijst voor de proef

| Onderdeel | Hergebruik | Omvang | Volgorde |
|---|---|---|---|
| Dicht en veilig: geplande routes op slot, open aanmeldroute, testdatabase, noodknop, gezondheidspagina | `lib/admin.ts`, `lib/meldingen.ts` | middel | 1 |
| Mail klaarzetten: Resend, domein, afmeldlink, onbestelbare mail, toestemming bewaren, eigen limiet per soort mail | `lib/email.ts`, tabel `email_log` | middel | 2 |
| Aanmelden zonder wachtwoord | Supabase-login blijft. Het scherm werkt nu met een wachtwoord (`app/login/page.tsx:137`), dus dat is nieuw | middel | 3 |
| Blokkenbibliotheek en regels: vaste tabel voor tien weken | Opzet van `lib/oefeningen.ts` en `lib/weekschema.ts` | klein in code. Het filmen is het grote werk | 4 |
| Video: blokken na elkaar afspelen in de pagina, ondertitels per blok, opslag buiten de map van de site | Videoweergave van `/oefeningen` | middel | 4, tegelijk |
| Pagina Vandaag, knop "Gedaan", weekteller | Tabel `voortgang`, `lib/datum.ts`. De rode waarschuwing uit `lib/weekschema.ts` gaat eruit | middel | 5 |
| Meting van de proefcijfers: één beheerpagina met vaste tellingen | Tabel `voortgang` | klein | 5, vóór het eerste lid |
| Dagelijkse mail-taak, één vast tijdstip | Cron in `vercel.json`. Vervangt de huidige herinnering, die "We hebben je gemist" zegt en elke 30 dagen blijft komen (`inactief/route.ts:107`) | middel | 6 |
| Productlink: vast product in code, zin "Advertentie" vast, kliks tellen | Pagina `/winkel` | klein | 7 |
| Lessenkaart: in de proef een betaallink van Mollie en met de hand afvinken (aanname: Mollie biedt dit) | Alleen `lib/mollie.ts`. De routes zitten vast aan partners (`app/api/betalingen/start/route.ts:35`) | klein nu, middel als je het bouwt | 8 |

## 5. Wat niet bouwen

Montage tot hele sessievideo's. YouTube-koppeling. Vriend-pas. Ambassadeurscodes. Weekbrief. Zelf een tijdstip kiezen (vraagt een taak per uur). Geplande agents. Een eigen betaalscherm voor de les, tot 5% koopt.

## 6. Grenzen en bewaking vanaf dag één

- **Noodknop.** Eén knop "Alles stilzetten" in het beheer, opgeslagen in de database. Niet als instelling in Vercel: die werkt pas na opnieuw online zetten. Mail, coach en concepten kijken er eerst naar.
- **Mailrem.** Eén mail per lid per dag, afgedwongen in de database. Een dubbele start verstuurt dan niets dubbel.
- **Wekker.** Om 10.00 uur controleert gewone code: is de mail weg, hoeveel kwam terug? Zo niet: melding naar jou (`lib/meldingen.ts`).
- **Sleutels.** Echte sleutels alleen in Vercel. Een agent krijgt één eigen smalle sleutel: iets in de goedkeurlijst zetten. `.env`-bestanden onleesbaar voor agents. Maandlimiet bij de AI-leverancier.
- **Misleide agents** (tekst van buiten die een agent opdrachten geeft). Ingangen: klantmail, `/hulp` zonder account, later reacties en winkelpagina's. Regel: wie tekst van buiten leest, schrijft alleen een concept. Code blokkeert daarin elke link buiten blijfsterk.nl en markeert bedragen. Geen agent leest reacties op Facebook of YouTube.
- **Goedkeuren.** Twee momenten werken voor berichten. Niet voor klantmail over geld of de les van vanavond: die krijgt een directe melding. De lijst is één pagina, zoals het postvak. Per stuk: precies wat de ontvanger ziet, de klantmail ernaast, controles in groen of rood, drie knoppen. Dinsdag en vrijdag één seintje met alleen aantal en link.
- **Kostentabel 5.1 mist:** video-opslag, vergadertool voor de les, kosten per betaling, AI-kosten van coach en hulp-assistent, back-ups, de controle door een ontwikkelaar. E-mail: 150 leden × 30 dagen is 4.500 mails, boven de gratis 3.000.

## 7. Eén vraag aan de eigenaar

Als de dagelijkse mail op zaterdagochtend niet vertrekt, of twee keer: wie merkt dat, en wie lost het op als jij er niet bent?
