# Regels en risico's: juridisch en regelgevend kader voor Blijf Sterk (NL + EU, korte BE-noten)

Stand: 18 nov 2026. Dit is geen juridisch advies. Notatie: items onder "Cited Findings" zijn in deze sessie in een bron gevonden. Items gemarkeerd **[achtergrondkennis, niet geverifieerd]** onder "Inferences" komen uit eerdere kennis van de onderzoeker en zijn deze sessie NIET in een bron gecontroleerd; de rapportschrijver moet ze als onzeker behandelen. Artikelnummers zijn alleen genoemd waar de bron ze noemt of waar het om algemeen bekende hoofdbepalingen gaat (gemarkeerd).

Context van het product (uit opdracht): intake met gezondheidsvragen (hart, duizeligheid, medicatie), AI-chatcoach via Anthropic API (beweegmotivatie, voedingstips), oefenvideo's, matching met trainers/fysio's/sportscholen die per lead betalen, plan om ~7.000 trainers (gevonden via Google Maps) koud te mailen, gezondheidsclaims ("vermindert valrisico"), eigenaar is eenmanszaak en wil AI-agents bijna alles laten doen.

---

## 1. AVG/GDPR voor gezondheidsgegevens (toestemming, DPIA, verwerkersovereenkomst, doorgifte VS, AP-richtlijnen)

### Takeaway
De intake verwerkt gezondheidsgegevens (bijzondere persoonsgegevens) van een kwetsbare groep, wat vrijwel zeker een DPIA vereist en uitdrukkelijke toestemming als grondslag; de grootste open risico's zijn de doorgifte naar de VS via de Anthropic API (DPF-status van Anthropic is onduidelijk, SCC's in de DPA zijn het betrouwbare vangnet) en transparantie richting gebruikers over wat er met chatinhoud gebeurt, iets waar de AP in 2025 expliciet op wees bij AI-chatbots.

### Cited Findings
- De AP heeft een bindende lijst van verwerkingen waarvoor een DPIA verplicht is (besluit gepubliceerd in de Staatscourant, 27 nov 2019, op basis van art. 35 lid 4 AVG); punt 7 is "Gezondheidsgegevens: grootschalige verwerkingen van gegevens over gezondheid" — [Staatscourant 2019-64418](https://zoek.officielebekendmakingen.nl/stcrt-2019-64418.pdf); [Dirkzwager](https://www.dirkzwager.nl/kennis/artikelen/definitieve-nederlandse-lijst-verwerkingen-waarbij-dpia-gegevensbeschermingseffectbeoordeling-verplicht-is-gepubliceerd)
- Naast de lijst gelden de negen WP248-criteria: voldoet een verwerking aan twee of meer (o.a. profilering, bijzondere gegevens, grootschaligheid, kwetsbare betrokkenen), dan is een DPIA aangewezen; volgens een secundaire bron toetst de AP bij gezondheidsgegevens standaard of er een DPIA is — [Legiscope](https://www.legiscope.com/blog/dpia-gegevensbeschermingseffectbeoordeling.html); [EDPB SME-gids](https://www.edpb.europa.eu/sme-data-protection-guide/faq-frequently-asked-questions/answer/what-data-protection-impact_nl)
- In 2026 consulteerde de AP een conceptlijst met DPIA-uitzonderingen (gericht op werknemersgegevens); Privacy First waarschuwde in aug 2026 voor het terugdringen van verplichte DPIA's. Of dat concept is vastgesteld kon niet worden bevestigd — [Salaris van Morgen, 6 juli 2026](https://www.salarisvanmorgen.nl/2026/07/06/consultatie-lijst-dpia-uitzonderingen-verwerking-persoonsgevens-werknemers/); [Dutch IT Channel, 25 aug 2026](https://www.dutchitchannel.nl/news/758380/privacy-first-vreest-mazen-in-wet-door-nieuwe-dpia-vrijstellingen)
- AP-rapport (RAN 4, 12 feb 2025): van negen populaire AI-chatbotapps voor vriendschap en mentale gezondheid gaven de meeste onbetrouwbare informatie, konden schadelijk zijn, waren onvoldoende transparant over wat met (gevoelige) chatgegevens gebeurt en reageerden slecht in crisissituaties — [NL Times, 13 feb 2025](https://nltimes.nl/2025/02/13/dutch-watchdog-warns-ai-chatbots-mental-health-unreliable-harmful); [Dutch IT Channel](https://www.dutchitchannel.nl/news/594009/ap-ai-chatbotapps-voor-vriendschap-en-mentale-gezondheid-ongenuanceerd-en-schadelijk)
- Het kabinet reageerde in aug 2025 op dat rapport en verwees naar de AI Act-transparantieplicht voor chatbots vanaf aug 2026 — [Kabinetsreactie, Eerste Kamer](https://www.eerstekamer.nl/behandeling/20250821/brief_regering_kabinetsreactie_op/document3/f=/vmq4iimc4pyv.pdf)
- AP en ACM: klantcontact mag niet uitsluitend via een AI-chatbot verlopen (alleen titel/kop gezien; inhoud niet gelezen) — [NJB](https://www.njb.nl/nieuws/ap-en-acm-klantcontact-mag-niet-alleen-via-ai-chatbot/)
- Anthropic: de Data Processing Addendum is opgenomen in de Commercial Terms en geldt dus automatisch voor API-gebruikers op standaardvoorwaarden — [Anthropic DPA](https://www.anthropic.com/legal/data-processing-addendum); [Sonomos-uitleg 2026](https://sonomos.ai/blog/claude-dpa-explained-2026/)
- Doorgifte: de DPA bevat EU-SCC's (Module 2/3). Over DPF-certificering van Anthropic zijn bronnen tegenstrijdig: Heuking (mei 2026) stelt dat Anthropic níet DPF-gecertificeerd is; andere (secundaire) sites zeggen van wel — [Heuking, 6 mei 2026](https://www.heuking.de/en/news-events/newsletter-articles/detail/anthropic-claude-in-the-enterprise-data-protection-and-compliance-requirements-for-the-use-of-generative-ai.html); tegengesproken door [CompanyScope](https://companyscope.io/vendors/anthropic)
- Inferentie via Anthropic API draait volgens een compliance-gids op Amerikaanse infrastructuur (EU-dataresidency alleen beperkt/enterprise, bronnen conflicteren); alternatief is Claude via AWS Bedrock of Google Cloud in een EU-regio. API-input/-output wordt volgens Anthropic niet voor training gebruikt — [compound.law](https://compound.law/en-DE/tools/anthropic-api/)

### Inferences
- **Grondslag:** gezondheidsgegevens zijn bijzondere persoonsgegevens; voor een commerciële, niet-zorg app is uitdrukkelijke toestemming (art. 9 lid 2 sub a AVG) de enige realistische uitzondering. Toestemming moet los, specifiek en intrekbaar zijn; de app moet ook werken voor wie de gezondheidsvragen overslaat (anders is toestemming mogelijk niet "vrij"). **[achtergrondkennis, niet geverifieerd]**
- **DPIA:** "grootschalig" is niet in een getal gedefinieerd, maar de combinatie gezondheidsgegevens + kwetsbare doelgroep (55+) + nieuwe technologie (AI) + matching/profilering raakt meerdere WP248-criteria. Conclusie: DPIA doen vóór brede lancering; bij hoog restrisico voorafgaande raadpleging AP (art. 36 AVG) **[art. 36 achtergrondkennis]**.
- **Wat er naar Anthropic gaat:** de coach krijgt waarschijnlijk intake-informatie mee als context. Minimaliseren (geen naam, geen e-mail, alleen noodzakelijke gezondheidsvelden) en in de privacyverklaring Anthropic als verwerker + VS-doorgifte noemen. Supabase, Vercel en Resend zijn ook verwerkers (verwerkersovereenkomsten en doorgifte per leverancier nagaan).
- **DPF:** het adequaatheidsbesluit EU-VS DPF dateert van 10 juli 2023 en het Gerecht van de EU verwierp volgens de onderzoeker in sept 2025 een vernietigingsberoep (zaak Latombe) **[achtergrondkennis, niet geverifieerd]**. Ook als DPF geldig blijft, helpt het alleen als de specifieke ontvanger gecertificeerd is → controleren op dataprivacyframework.gov; anders steunen op de SCC's in de DPA plus een transfer impact assessment.
- **Art. 22 AVG (geautomatiseerde besluiten):** als een AI-agent zelfstandig partners afwijst (toetsing) of bepaalt wie welke trainer te zien krijgt, kan dat een besluit met "aanmerkelijke gevolgen" zijn → menselijke tussenkomst en uitleg inbouwen. **[achtergrondkennis]**
- **Bewaartermijn en rechten:** inzage/verwijdering moet ook chatlogs en tickets omvatten; het geplande "na 2 jaar inactief verwijderen" past hierbij.

### Gaps
- Actuele DPF-status van Anthropic kon niet primair worden bevestigd (dataprivacyframework.gov niet geraadpleegd).
- Geen specifieke AP-richtlijn gevonden over (fitness)gezondheidsapps voor ouderen; het AP-rapport ging over companion/therapie-chatbots, niet over beweegcoaches.
- Volledige AP/ACM-tekst over "niet alleen AI-chatbot in klantcontact" niet gelezen (alleen kop).
- Status van de Digital Omnibus-wijzigingen op de AVG zelf (o.a. voorgestelde aanpassingen definities/AI-training) niet onderzocht.

---

## 2. EU AI Act: verplichtingen, data, hoog-risico, Digital Omnibus

### Takeaway
Voor Blijf Sterk gelden nu vooral de transparantieplichten van art. 50 (melden dat je met AI praat: sinds 2 aug 2026; markering/labeling van AI-gegenereerde beelden/video, met uitstel tot 2 dec 2026 alleen voor systemen die al vóór 2 aug 2026 op de markt waren) en AI-geletterdheid (art. 4, sinds 2 feb 2025). Een fitness-/beweegcoach staat niet in Annex III; hoog-risico ontstaat pas als de software een medisch hulpmiddel wordt dat een notified body nodig heeft (Annex I, uitgesteld tot 2 aug 2028).

### Cited Findings
- Digital Omnibus (AI): politiek akkoord 6/7 mei 2026, Parlement 16 juni 2026, Raad 29 juni 2026; volgens secundaire bronnen gepubliceerd als Verordening (EU) 2026/1744 in het Publicatieblad op 24 juli 2026, in werking 27 juli 2026 — [Usercentrics](https://usercentrics.com/knowledge-hub/eu-ai-act-high-risk-delay-article-50-transparency-consent/); [AIActo](https://www.aiacto.eu/en/blog/digital-omnibus-ai-act-report-2027). (Verordeningsnummer niet in primaire bron (EUR-Lex) geverifieerd; Jones Walker en Gibson Dunn noemen geen nummer.)
- Hoog-risico Annex III (zelfstandige systemen) uitgesteld van 2 aug 2026 naar **2 dec 2027**; Annex I (AI in gereguleerde producten zoals medische hulpmiddelen) van 2 aug 2027 naar **2 aug 2028**; vaste data in plaats van de door de Commissie voorgestelde voorwaardelijke trigger — [Gibson Dunn](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/); [Jones Walker](https://www.joneswalker.com/en/insights/blogs/ai-law-blog/yes-august-2-still-matters-the-eu-approved-a-high-risk-ai-delay-but-most-trans.html)
- Art. 50 (transparantie) geldt ongewijzigd vanaf **2 aug 2026**, inclusief art. 50(1) (mensen informeren dat ze met een AI-systeem communiceren); alleen art. 50(2) (machineleesbare markering van synthetische content) krijgt voor systemen die vóór 2 aug 2026 op de markt waren uitstel tot **2 dec 2026** — [Gibson Dunn](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/); [Jones Walker](https://www.joneswalker.com/en/insights/blogs/ai-law-blog/yes-august-2-still-matters-the-eu-approved-a-high-risk-ai-delay-but-most-trans.html)
- Op 8 juli 2026 concludeerde de Commissie dat de door haar gefaciliteerde Code of Practice (markering en labeling AI-content) art. 50(2), (4) en (5) adequaat dekt; AI Board adequaatheidsbeoordeling 9 juli 2026. Naleving helpt maar is geen sluitend bewijs. Concept-richtsnoeren art. 50 in consultatie 8 mei–3 juni 2026; definitieve versie nog niet verschenen (volgens Jones Walker) — [Jones Walker](https://www.joneswalker.com/en/insights/blogs/ai-law-blog/yes-august-2-still-matters-the-eu-approved-a-high-risk-ai-delay-but-most-trans.html)
- AI-geletterdheid (art. 4) geldt sinds 2 feb 2025; de Omnibus maakt er een inspanningsverplichting ("ondersteunen") van in plaats van het garanderen van een bepaald niveau — [Gibson Dunn](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/)
- Boetes art. 50: tot €15 mln of 3% wereldwijde omzet; voor mkb/start-ups geldt het láágste van beide plafonds — [Jones Walker](https://www.joneswalker.com/en/insights/blogs/ai-law-blog/yes-august-2-still-matters-the-eu-approved-a-high-risk-ai-delay-but-most-trans.html)
- Nieuw verbod (art. 5) op "nudifier"-apps en CSAM-generatie, overgangstermijn tot 2 dec 2026 (niet relevant voor Blijf Sterk, wel bewijs van gewijzigde art. 5) — [Gibson Dunn](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/)

### Inferences
- **Coach-chat:** valt onder art. 50(1) → duidelijk melden dat "Dirk, je virtuele coach" een AI is (niet de echte Dirk). Gezien de naam "Dirk" en een oudere doelgroep is dit extra belangrijk; een AI-avatar met Dirks gezicht/stem verhoogt de transparantie-eis (deepfake-achtig).
- **AI-gegenereerde oefenvideo's en advertenties:** realistische AI-video van mensen valt onder de deepfake-labeling (art. 50(4)) voor de *gebruiksverantwoordelijke* (Blijf Sterk). Markering (50(2)) is primair een plicht van de *aanbieder* van de videogenerator (Runway e.d.), niet van Blijf Sterk. Advies: elke AI-gegenereerde video en elke AI-advertentie zichtbaar labelen. **[verdeling 50(2)/50(4) achtergrondkennis]**
- **Hoog-risico:** Annex III bevat (voor zover bekend) geen fitness/leefstijlcoaching; wel o.a. toegang tot essentiële diensten, verzekeringen (risicobeoordeling levens-/ziektekostenverzekering) en werkgelegenheid. Als Blijf Sterk later met zorgverzekeraars risicoscores per persoon zou maken, kan dat richting Annex III schuiven. **[achtergrondkennis]**
- **Verboden praktijk art. 5 (sinds 2 feb 2025):** AI die kwetsbaarheden door leeftijd uitbuit en daardoor aanzienlijke schade veroorzaakt is verboden. Een coach die ouderen manipulatief naar betaalde trainers duwt kan daar in theorie onder vallen; het bestaande principe "de coach dringt nooit aan" is hier juridisch nuttig. **[achtergrondkennis, niet geverifieerd in deze sessie]**
- Blijf Sterk is "gebruiksverantwoordelijke" (deployer) van Claude, niet de aanbieder van een GPAI-model; de GPAI-modelverplichtingen (sinds 2 aug 2025) liggen bij Anthropic. **[achtergrondkennis]**

### Gaps
- Primaire EUR-Lex-tekst van de Omnibus (nummer 2026/1744) niet zelf geverifieerd.
- Definitieve art. 50-richtsnoeren: status na juli 2026 onbekend.
- Of de Omnibus de toepassingsdatum van art. 50(4) specifiek wijzigt: niet expliciet in de bronnen (Jones Walker behandelt alle overige art. 50-plichten als 2 aug 2026).

---

## 3. MDR: wanneer wordt beweegsoftware/valpreventie een medisch hulpmiddel?

### Takeaway
Kwalificatie hangt af van het *beoogde doel* zoals de fabrikant dat zelf communiceert (labels, website, reclame). Algemene beweegmotivatie en "blijf fit" is lifestyle/wellbeing; claims als "vermindert valrisico", valrisico-inschatting per persoon of oefeningen "tegen" een aandoening kunnen de software richting medisch hulpmiddel (MDR, regel 11) duwen, met CE-markering en mogelijk een notified body als gevolg.

### Cited Findings
- MDCG 2019-11 Rev.1 (kwalificatie en classificatie van software onder MDR/IVDR) is op 17 juni 2025 door de Commissie gepubliceerd — [Europese Commissie](https://health.ec.europa.eu/latest-updates/update-mdcg-2019-11-rev1-qualification-and-classification-software-regulation-eu-2017745-and-2025-06-17_en)
- Rev.1 voegt expliciet medische AI toe en verduidelijkt grenzen bij algoritmen voor ziektevoorspelling en risicostratificatie; de kwalificatielogica en de structuur van regel 11 zijn niet veranderd — [Emergo by UL](https://www.emergobyul.com/news/european-revision-primary-software-guidance-mdcg-2019-11-revision-1-small-changes-meaningful); [MDR Regulator](https://mdrregulator.com/news/revised-mdcg-2019-11-guidance-updated-approach-to-qualification-and-classification-of-medical-software)
- Kwalificatie draait vooral om het beoogde doel; marketingclaims kunnen bepalen of een product een medisch hulpmiddel is — [OpenRegulatory](https://openregulatory.com/mdcg/mdcg-2019-11)
- MDCG 2025-4 (gepubliceerd een dag vóór Rev.1) verduidelijkt verantwoordelijkheden van online operators zoals app-platforms — [Osborne Clarke](https://www.osborneclarke.com/insights/eu-confirms-app-stores-and-developers-are-subject-medical-device-laws)

### Inferences
- **Wettelijke definitie:** MDR (Verordening (EU) 2017/745, van toepassing sinds 26 mei 2021) noemt als medische doeleinden o.a. diagnose, *preventie*, monitoring, voorspelling, prognose, behandeling of verlichting van *ziekte*, en diagnose, monitoring, behandeling, verlichting of compensatie van *letsel of beperking*. "Preventie" staat (naar herinnering van de onderzoeker) alleen bij ziekte, niet bij letsel. Vallen is een letselrisico; valrisico *voorspellen* of *monitoren* per persoon is daarom riskanter dan algemene beweegadviezen. **[achtergrondkennis, exacte tekst art. 2 lid 1 MDR niet geverifieerd]**
- **Praktische grens voor Blijf Sterk:**
  - Laag risico: "beweegprogramma om fit en zelfstandig te blijven", algemene oefeningen voor iedereen, motivatie, herinneringen, verwijzing naar de huisarts bij klachten.
  - Hoger risico: individuele valrisicoscore uit de intake; oefeningen aanpassen op basis van een diagnose of medicatie; de AI die zegt welke oefening "veilig is bij uw hartklachten"; claims als "vermindert valrisico", "helpt bij artrose", "revalidatie".
  - De gezondheidsvragen in de intake als *veiligheidsfilter* ("bij ja: eerst overleggen met huisarts") is gangbaar en niet in zichzelf medisch, maar de AI mag er geen individuele medische beoordeling van maken.
- Wordt het toch een hulpmiddel onder regel 11, dan is klasse IIa of hoger (notified body) waarschijnlijk, en dan valt de AI ook onder hoog-risico van de AI Act (Annex I, vanaf 2 aug 2028). Dat is voor een eenmanszaak onhaalbaar → claims en functies bewust aan de lifestyle-kant houden.
- Toezicht in NL: IGJ (medische hulpmiddelen). **[achtergrondkennis]**

### Gaps
- Volledige tekst MDCG 2019-11 Rev.1 over het onderscheid lifestyle/wellbeing vs medisch niet gelezen.
- Geen IGJ-besluit of NL-uitspraak gevonden over beweeg-/valpreventie-apps.

---

## 4. Gezondheidsclaims in reclame (Reclamecode, KOAG/KAG, voedingsclaims, medische claims)

### Takeaway
Voor een beweegdienst geldt de algemene Nederlandse Reclame Code (gezondheidsclaims moeten wetenschappelijk onderbouwd zijn, niet misleidend); de Code Aanprijzing Gezondheidsproducten en KOAG/KAG-toetsing richten zich op *producten*, niet direct op een beweegdienst, maar de RCC vraagt KOAG/KAG bij gezondheidsclaims routinematig om advies. "Vermindert valrisico" is in een publieke uiting een medisch getinte claim die bewijs en voorzichtige formulering vereist.

### Cited Findings
- Volgens de Nederlandse Reclame Code moeten claims over gezondheidsvoordelen wetenschappelijk onderbouwd zijn — [AKD Kroniek warenwetgeving 2023-2024](https://www.akd.eu/akdfiles/5699/Preview-Kroniek-jurisprudentie-warenwetgeving-2023-2024.pdf)
- Bij klachten over gezondheidsproducten en (medische) claims vraagt de Reclame Code Commissie gebruikelijk de Keuringsraad KOAG/KAG om advies — [RCC 2016/00278A](https://www.boek9.nl/system/files/B92016/RCC_2016.00278A.pdf)
- De RCC rekende reviews met verboden medische claims tot reclame waarvoor de exploitant verantwoordelijk is (onder CAG en NRC) — [AKD Kroniek 2023-2024](https://www.akd.eu/akdfiles/5699/Preview-Kroniek-jurisprudentie-warenwetgeving-2023-2024.pdf)
- Medische hulpmiddelen vallen onder een eigen code (Code Publieksreclame Medische Zelfzorg Hulpmiddelen) — [Dirkzwager](https://www.dirkzwager.nl/kennis/artikelen/reclame-voor-voeding-wat-mag-wel-en-wat-niet)

### Inferences
- **Code Publieksreclame voor Geneesmiddelen:** niet van toepassing (Blijf Sterk verkoopt geen geneesmiddelen). **[inferentie]**
- **Claimsverordening (EG) 1924/2006:** geldt voor voedings- en gezondheidsclaims op/over *levensmiddelen*. Algemene voedingstips van de coach ("eet voldoende eiwit") zijn geen claim over een specifiek levensmiddel; zodra de coach of de winkel een product (supplement, eiwitshake, sponsorproduct) aanprijst met een gezondheidseffect, gelden de toegelaten EU-claimslijst en KOAG/KAG-preventieve toetsing. **[achtergrondkennis, niet geverifieerd]**
- **Medische claims:** het verbod op medische claims (ziekte voorkomen/genezen) geldt in NL voor waren (Geneesmiddelenwet/Warenwet); voor een dienst is het risico eerder misleidende reclame (art. 6:193a e.v. BW, oneerlijke handelspraktijken) en het MDR-risico uit vraag 3. **[achtergrondkennis]**
- **Concrete aanbeveling voor teksten:** "Krachttraining helpt om sterk en zelfstandig te blijven" (algemeen, met bronverwijzing naar bijv. Beweegrichtlijnen Gezondheidsraad) is veiliger dan "Blijf Sterk vermindert uw valrisico". Testimonials en reviews zijn ook reclame (zie RCC-lijn hierboven).
- **AI-gegenereerde marketing:** een AI-agent die zelf advertentieteksten maakt kan ongemerkt medische claims of ongefundeerde cijfers verzinnen; menselijke eindcontrole of een vaste claimslijst is nodig.

### Gaps
- Geen RCC-/KOAG-uitspraak gevonden specifiek over valpreventie- of beweegprogramma-claims.
- Niet geverifieerd of de Nederlandse Reclame Code (NRC) in 2025-2026 is herzien.

---

## 5. Koude e-mail aan trainers/zzp'ers, Google Maps-data, informatieplicht art. 14 AVG

### Takeaway
Ongevraagde commerciële e-mail vereist in NL voorafgaande toestemming (opt-in, art. 11.7 Telecommunicatiewet); een zzp'er/eenmanszaak is een natuurlijk persoon (dat staat voor telefonie expliciet bij de ACM) en de B2B-uitzondering is smal. Massaal mailen van ~7.000 trainers zonder toestemming is daarmee een duidelijk handhavingsrisico (ACM), plus een AVG-probleem (grondslag, art. 14-informatieplicht) en mogelijk een schending van de Google-voorwaarden als de adressen via Google Maps/Places zijn verzameld.

### Cited Findings
- Voor directmarketing via elektronische berichten (e-mail, sms) geldt op grond van art. 11.7 lid 1 Tw een opt-in-systeem — [Kamerstukken 26643-484](https://zoek.officielebekendmakingen.nl/vandaag/kst-26643-484.odt)
- ACM: spam is ongevraagde reclame via e-mail, sms of app zonder toestemming; spam is verboden; bedrijven mogen alleen reclame sturen aan (ex-)klanten voor soortgelijke producten/diensten, en elk bericht moet een eenvoudige afmeldmogelijkheid bevatten — [ACM spam](https://www.acm.nl/nl/spam)
- ACM (telefonie): consumenten en andere natuurlijke personen, zoals eenmanszaak, vof en maatschap, mogen alleen met toestemming of onder een uitzondering worden gebeld — [ACM telefonische verkoop](https://www.acm.nl/nl/onderwerpen/telecommunicatie/zakelijke-klanten-telecom/telefonische-verkoop/mogen-andere-bedrijven-mij-bellen-om-iets-te-verkopen)
- Een advocatenbron stelt dat bij e-mail niet de rechtsvorm beslissend is; de B2B-uitzondering in lid 3 geldt alleen onder strikte voorwaarden aan het adres en het gebruik; een algemeen info@-adres is op zichzelf geen bewijs dat het bedrijf reclame wil ontvangen; bewijslast voor toestemming/uitzondering ligt bij de afzender — [Overloop (blog)](https://overloop.com/nl/blog/koude-acquisitie-wetgeving) (secundaire, commerciële bron; wettekst niet zelf geverifieerd)
- Telemarketing mag per 1 juli 2026 alleen nog met toestemming (einde soft opt-in voor bellen); voor e-mail/sms blijft de bestaande klant-uitzondering — [ICTRecht](https://www.ictrecht.nl/en/blog/end-of-the-soft-opt-in-telemarketing-from-1-july-2026-only-with-consent)
- De ACM heeft eerder boetes opgelegd voor overtreding van het spamverbod (voorbeeld: boetebesluit 19 april 2011) — [ACM boetebesluit](https://www.acm.nl/sites/default/files/old_publication/publicaties/10216_boetebesluit-overtreding-spamverbod-2011-04-19.pdf)

### Inferences
- **Kernconclusie:** de meeste personal trainers zijn eenmanszaken/zzp'ers → natuurlijke personen → voor ongevraagde reclame-e-mail is toestemming nodig. De lijst van 6.995 e-mailadressen mag dus niet zonder meer voor een wervingsmailing worden gebruikt. Zelfs voor BV's/sportscholen (rechtspersonen) is de uitzondering beperkt. **[exacte formulering lid 3 niet geverifieerd]**
- **Grijze zone "persoonlijke uitnodiging":** een individueel, niet-commercieel klinkend bericht verandert de kwalificatie niet; een uitnodiging om betaald partner te worden is reclame.
- **Veiliger alternatieven:** (a) via beroepsverenigingen/brancheorganisaties of hun nieuwsbrieven laten aankondigen; (b) een contactformulier op de site van de trainer gebruiken (handmatig, één-op-één; ook hier blijft spamrisico, minder bij werkelijk individueel contact); (c) bellen alleen met toestemming (sinds 1 juli 2026); (d) LinkedIn/advertenties gericht op trainers; (e) eerst om toestemming vragen is zelf al een ongevraagd bericht.
- **Google Maps/Places:** de Google Maps Platform-voorwaarden verbieden (naar herinnering) het scrapen, bulk-downloaden en langdurig cachen van Places-content buiten de toegestane API-toepassingen en het bouwen van een eigen database ermee. Een lijst van 7.681 trainers uit Google Maps kan daarmee strijdig zijn. **[achtergrondkennis, niet geverifieerd: Google Maps Platform Terms niet gelezen]**
- **AVG:** namen + e-mailadressen van eenmanszaken zijn persoonsgegevens. Grondslag zou gerechtvaardigd belang moeten zijn (belangenafweging, met spamverbod als zwaarwegend tegenargument). Art. 14 AVG: bij gegevens die niet van de betrokkene zelf komen moet de betrokkene binnen een redelijke termijn (uiterlijk één maand) of uiterlijk bij het eerste contact geïnformeerd worden over bron, doel, rechten enz. **[art. 14-termijnen achtergrondkennis]**
- **AI-agent die mailt:** de juridische afzender en verantwoordelijke is altijd de onderneming (Dirk); een fout van de agent is een fout van Dirk.
- **België (kort):** BE kent een iets ruimere B2B-uitzondering voor e-mail aan rechtspersonen via niet-persoonlijke adressen (KB 4 april 2003) **[achtergrondkennis, niet geverifieerd]**; eenmanszaken blijven ook daar natuurlijke personen.

### Gaps
- Volledige actuele tekst van art. 11.7 Tw (alle leden) niet kunnen lezen (wetten.overheid.nl-pagina te lang/afgekapt).
- Geen recente (2024-2026) ACM-handhaving specifiek tegen B2B-mail aan zzp'ers gevonden.
- Google Maps Platform Terms niet in deze sessie geraadpleegd.

---

## 6. Aansprakelijkheid: Wkkgz, exoneratie bij letsel, verzekering, eenmanszaak vs BV

### Takeaway
De Wkkgz geldt voor "zorgaanbieders"; een commercieel beweegplatform is waarschijnlijk geen zorgaanbieder, maar aangesloten fysiotherapeuten wel. Aansprakelijkheid voor letsel bij oefenen kan richting consumenten vrijwel niet worden uitgesloten; een eenmanszaak betekent dat Dirk met privévermogen aansprakelijk is, wat een BV en een aansprakelijkheidsverzekering (bedrijfs- en beroepsaansprakelijkheid) dringend maakt vóór schaalvergroting.

### Cited Findings
- De Wkkgz geldt voor alle zorgaanbieders, waaronder zelfstandig beroepsbeoefenaren zoals zzp'ers, huisartsen en fysiotherapeuten — [Ondernemersplein](https://ondernemersplein.overheid.nl/wetten-en-regels/kwaliteit-klachten-en-geschillen-de-zorg-wkkgz/)
- Registratie onder bepaalde SBI-codes betekent dat men sowieso onder de Wkkgz valt; per specifieke handeling kan worden nagegaan of die buiten de Wkkgz valt — [ZZP Nederland](https://www.zzp-nederland.nl/kennisbank/wkkgz-en-zzpers); [SCAG zelftest](https://scag.nl/media/hbhdsoda/wkkgz_val-ik-onder-de-wet_2.pdf)
- De IGJ heeft een toetsingskader voor persoonsgerichte leefstijlbegeleiding *in de zorg* (aug 2022), gebaseerd op de Wkkgz — [IGJ toetsingskader](https://www.igj.nl/binaries/igj/documenten/toetsingskaders/2022/08/31/toetsingskader-persoonsgerichte-leefstijlbegeleiding-in-de-zorg/Toetsingskader+leefstijlbeleiding+augustus+2022.pdf)

### Inferences
- **Wkkgz voor Blijf Sterk:** zolang Blijf Sterk geen "zorg" levert (geen behandeling, geen individuele medische begeleiding, geen GLI-contract) is het waarschijnlijk geen zorgaanbieder. Hoe meer de AI-coach individueel advies geeft over klachten/medicatie, hoe dichter het bij "zorg" komt. Geen zekere bron gevonden.
- **Exoneratie:** in consumentenvoorwaarden zijn bedingen die aansprakelijkheid voor dood of lichamelijk letsel uitsluiten/beperken volgens de EU-oneerlijke-bedingenrichtlijn (93/13/EEG, bijlage) indicatief oneerlijk, en staan beperkingen van wettelijke schadevergoedingsplicht op de grijze lijst van art. 6:237 BW. Een clausule "Blijf Sterk is nooit aansprakelijk voor blessures" zal bij een consument vrijwel zeker sneuvelen. **[achtergrondkennis, niet geverifieerd in deze sessie]**
- Wat wél helpt: duidelijke waarschuwingen en screening (intake-vragen, "overleg eerst met huisarts bij..."), oefeningen laten nalopen door een fysiotherapeut (staat al op de lijst), stoppen-bij-pijn-instructies, en vastleggen dat de AI-coach geen medisch advies geeft. Dit verlaagt de kans op schuld (onrechtmatige daad/tekortkoming), niet de wettelijke aansprakelijkheid zelf.
- **Productaansprakelijkheid:** de nieuwe EU-productaansprakelijkheidsrichtlijn (2024/2853) rekent software uitdrukkelijk tot "product"; omzetting uiterlijk 9 dec 2026. Dat kan een AI-app/software met gebrek onder risicoaansprakelijkheid brengen voor letselschade. **[achtergrondkennis, niet geverifieerd; relevant en tijdgevoelig — rapportschrijver zou dit als te controleren punt moeten noemen]**
- **Eenmanszaak vs BV:** bij een eenmanszaak is er geen scheiding tussen zakelijk en privévermogen; letselclaims, AVG-boetes (AP) of ACM-boetes kunnen privévermogen raken. Een BV beperkt dit (behalve bij ernstig verwijtbaar bestuur). Daarnaast: bedrijfsaansprakelijkheidsverzekering (AVB) en, gezien adviesachtige dienst, beroepsaansprakelijkheid; nagaan of AI-advies en online coaching gedekt zijn. **[algemene kennis]**

### Gaps
- Geen bron gevonden die expliciet zegt dat online beweegplatforms buiten de Wkkgz vallen.
- Stand van NL-omzetting van richtlijn 2024/2853 niet onderzocht.
- Verzekeringsmarkt voor AI-coaching (dekking, premies) niet onderzocht.

---

## 7. Leadvergoedingen en betaalde rangschikking (KNGF/Wet BIG, UCPD/Omnibus, ACM)

### Takeaway
Betaalde positie of "aanbevolen"-labels moeten voor consumenten duidelijk herkenbaar zijn (ACM-leidraad; "betaalde positie" wordt beter begrepen dan "gesponsord"). Voor fysiotherapeuten die per patiënt betalen bestaat een beroepsethisch en zorgrechtelijk risico (vrije keuze, objectieve verwijzing), maar de concrete KNGF-regel hierover kon niet worden gevonden.

### Cited Findings
- De ACM-Leidraad Bescherming Online Consument (versie mei 2024) behandelt betaalde ranking als marketingtechniek met grenzen; platforms moeten duidelijk maken welke resultaten betaald zijn, zodat gebruikers dat zien én begrijpen — [ACM leidraad 2024](https://www.acm.nl/system/files/documents/leidraad-bescherming-online-consument-2024.pdf); [ACM](https://www.acm.nl/nl/node/20395)
- ACM-onderzoek: de tag "gesponsord" wordt door slechts een klein deel van de consumenten begrepen; "betaalde positie" is duidelijker; transparantie-uitingen zijn vaak slecht zichtbaar — [ACM](https://www.acm.nl/nl/node/20395)
- ACM ziet risico's van betaald ranken voor consumenten en concurrentie (hogere prijzen, mindere kwaliteit; commissie wordt doorberekend) — [ACM publicatie](https://www.acm.nl/nl/publicaties/acm-ziet-risicos-van-betaald-ranken-voor-consumenten-en-concurrentie)
- De ACM heeft ook een leidraad over de Platform-to-Business-verordening (informatie aan zakelijke gebruikers, zoals rankingparameters) — [ACM leidraad onlineplatforms](https://www.acm.nl/nl/publicaties/acm-publiceert-leidraad-over-regels-voor-onlineplatforms-en-onlinezoekmachines)
- NZa-consumenteninformatie: bij verwijzing naar vervolgzorg adviseert de zorgaanbieder zo objectief mogelijk en wijst op keuzevrijheid — [NZa](https://puc.overheid.nl/nza/doc/PUC_744299_22/)

### Inferences
- **UCPD/Omnibus (Richtlijn (EU) 2019/2161, van toepassing sinds 28 mei 2022):** zoekresultaten tonen zonder duidelijke vermelding van betaalde reclame of betaling voor hogere ranking staat op de zwarte lijst; daarnaast moeten de hoofdparameters van rangschikking bekend worden gemaakt. Als alleen betalende partners worden getoond en de agent ze "aanbevolen" noemt, moet duidelijk zijn dat (a) alleen betalende partners in de selectie zitten en (b) waarop de aanbeveling is gebaseerd. **[achtergrondkennis, niet geverifieerd in deze sessie]**
- Het Blijf Sterk-principe "gebruikers zien alleen onze eigen partners" is op zich toegestaan, mits eerlijk gecommuniceerd ("Wij tonen alleen aangesloten partners. Zij betalen een vergoeding als u kiest.").
- **P2B-verordening (2019/1150, sinds 12 juli 2020):** richting partners moeten de rankingparameters en eventuele betaalde invloed in de voorwaarden staan. **[achtergrondkennis]**
- **DSA:** micro- en kleine ondernemingen zijn uitgezonderd van een deel van de extra platformplichten (o.a. aanbevelingssystemen); basisplichten (contactpunt, voorwaarden, notice-and-action) gelden wel. **[achtergrondkennis, niet geverifieerd]**
- **Fysiotherapeuten:** fysiotherapeuten zijn BIG-geregistreerd en vallen onder tuchtrecht en de KNGF-beroepscode (alleen voor leden). Betalen per doorverwezen patiënt kan botsen met regels over belangenverstrengeling, onafhankelijkheid en vrije artsenkeuze; ook kan de NZa-regelgeving over tarieven/declaraties een rol spelen als de behandeling vergoed wordt. Advies: KNGF en/of een gezondheidsjurist vragen vóór fysio's per lead laten betalen; alternatief is een vast abonnement in plaats van per-patiënt-fee. **[inferentie; geen bron voor concrete regel]**

### Gaps
- De tekst van de KNGF-beroepscode over betalen voor verwijzingen/patiënten is niet gevonden.
- Geen tuchtrechtspraak gevonden over fysiotherapeuten die betalen voor leads via platforms.
- Omnibusrichtlijn/UCPD-tekst niet zelf op EUR-Lex geverifieerd.

---

## 8. Autonoom draaien met AI-agents: wat moet bij een mens blijven? (incl. advertentieplatforms)

### Takeaway
Juridisch blijft Dirk (of later een BV met een natuurlijke persoon als bestuurder) voor alles verantwoordelijk: een AI-agent heeft geen rechtspersoonlijkheid, kan niet ingeschreven staan, niet tekenen, geen aangifte doen en niet door KYC komen. AI-agents mogen werk voorbereiden, maar besluiten met juridische of medische gevolgen, betalingen, contracten, partnertoelating (BIG-check), publieke gezondheidsclaims en massacommunicatie horen een menselijke goedkeuring te hebben.

### Cited Findings
- AP en ACM: klantcontact mag niet alleen via een AI-chatbot (een mens moet bereikbaar zijn) — [NJB](https://www.njb.nl/nieuws/ap-en-acm-klantcontact-mag-niet-alleen-via-ai-chatbot/) (alleen kop gezien)
- AI-geletterdheid: sinds 2 feb 2025 moeten aanbieders en gebruiksverantwoordelijken AI-geletterdheid van personeel ondersteunen (na Omnibus een inspanningsplicht) — [Gibson Dunn](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/)
- Meta: de Personal Attributes-regel verbiedt advertenties die kennis van persoonlijke kenmerken (o.a. medische aandoeningen) suggereren; volgens een secundaire bron is de handhaving in 2026 aangescherpt tot indirecte suggesties — [Stackmatix](https://www.stackmatix.com/blog/meta-ads-policy); [Accelerated Digital Media](https://www.accelerateddigitalmedia.com/insights/guide-to-social-media-health-ad-restrictions-2026/)
- Meta past een "AI info"-label toe op content met fotorealistische AI-beelden (sinds 2024, voorheen "Made with AI"); claims over een verplicht "AI-generated"-label voor alle advertenties zijn niet bevestigd — [Accelerated Digital Media](https://www.accelerateddigitalmedia.com/insights/guide-to-social-media-health-ad-restrictions-2026/) (secundaire bron)
- Meta's geautomatiseerde (Advantage+) campagnes kunnen zelf beleidsschendingen veroorzaken (AI-gegenereerde varianten) — [AuditSocials](https://www.auditsocials.com/blog/meta-advantage-plus-automated-ads-compliance-policy-violations-2026) (secundaire bron)
- Google Ads Healthcare and Medicines-beleid is in 2025 meerdere keren aangepast (o.a. aug 2025 verdwijnen label "Restricted Medical Content", okt 2025 contextueel gebruik van receptgeneesmiddeltermen) — [Google Ads Help, aug 2025](https://support.google.com/adspolicy/answer/16421477); [Google Ads Help, okt 2025](https://support.google.com/adspolicy/answer/16606361)

### Inferences
Wat wettelijk of praktisch een mens/rechtssubject vereist **[grotendeels achtergrondkennis; geen primaire bron per punt gevonden in deze sessie]**:
- **KvK-inschrijving, bestuurder BV, UBO-registratie:** natuurlijke personen; een BV heeft minstens één bestuurder nodig (natuurlijk persoon of rechtspersoon, uiteindelijk een mens).
- **Belastingaangiften (IB/btw), boekhouding, bewaarplicht:** verantwoordelijkheid van de ondernemer; AI kan voorbereiden, Dirk ondertekent/dient in.
- **Contracten tekenen (partners, sponsors, verwerkers):** wilsverklaring wordt aan Dirk toegerekend; ook een door een agent verstuurd akkoord bindt hem mogelijk. Dus: agents geen bevoegdheid geven om te accepteren.
- **Mollie en andere betaaldiensten:** KYC/Wwft-identificatie van de ondernemer en UBO; dat kan een agent niet doen en mag niet gedelegeerd worden.
- **Partnertoelating:** BIG-check fysio's en registraties (NL Actief/EREPS) blijven menselijke controle; AI-afwijzing zonder menselijke blik raakt art. 22 AVG.
- **Klantenservice:** een mens moet bereikbaar zijn (AP/ACM); het bestaande ontwerp "de assistent verstuurt zelf nooit mail; alleen Dirk" past hierbij.
- **Marketing door agents:** spamverbod, claimsregels en AI-labels gelden voor elk bericht; de agent kan geen toestemming "aannemen". Vaste claimslijst + menselijke goedkeuring per campagne.
- **AI-gegenereerde oefenvideo's:** risico op onjuiste/gevaarlijke beweging (letsel), auteursrecht/licentie van de generator, deepfake-labeling (art. 50) en het eigen principe "video-beweging niet door AI laten verzinnen". Elke nieuwe oefening/video: menselijke en bij voorkeur fysio-controle vóór publicatie.
- **Aansprakelijkheid:** er is geen aparte "AI-aansprakelijkheid"; de EU trok in 2025 het voorstel voor een AI-aansprakelijkheidsrichtlijn in **[achtergrondkennis, niet geverifieerd]**. Fouten van agents vallen onder gewone regels (onrechtmatige daad, wanprestatie, productaansprakelijkheid) en worden aan de ondernemer toegerekend.

### Gaps
- Meta's officiële Health & Wellness- en AI-disclosurebeleid niet primair gelezen; secundaire bronnen spreken elkaar tegen.
- Google's beleid over AI-gegenereerde content in advertenties (synthetic content disclosure, geldt vooral voor politieke ads) niet onderzocht.
- Mollie-voorwaarden voor eenmanszaken/gezondheidsdiensten niet gecontroleerd.
- Geen bron gevonden over status van het (ingetrokken) AI-aansprakelijkheidsrichtlijnvoorstel.

---

## Korte prioriteitenlijst (synthese van de onderzoeker, geen bron per regel)
1. Niet koud mailen naar de 7.000 trainers zonder toestemming; herzien wervingsplan (hoogste directe handhavingsrisico; ACM + AP + Google-voorwaarden).
2. DPIA + expliciete toestemming + privacyverklaring met Anthropic/VS-doorgifte vóór brede lancering; DPF-status Anthropic checken of EU-hosting (Bedrock/Vertex EU) overwegen.
3. AI-transparantie (art. 50, sinds 2 aug 2026): coach duidelijk als AI melden; AI-video's/advertenties labelen.
4. Claims afzwakken: geen "vermindert valrisico" als productclaim; geen individuele valrisicoscore (MDR-risico).
5. "Aanbevolen"/selectie van betalende partners expliciet als betaald/aangesloten benoemen; fysio-per-lead eerst laten toetsen (KNGF/jurist).
6. BV + aansprakelijkheidsverzekering overwegen vóór schaal; letselexoneratie werkt niet tegenover consumenten.
7. Menselijke goedkeuring houden op: contracten, betalingen, belastingen, partnertoelating/BIG, nieuwe oefeningen/video's, campagnes, en een bereikbare mens in klantcontact.
