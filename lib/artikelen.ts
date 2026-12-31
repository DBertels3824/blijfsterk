// De artikelen van Blijf Sterk. Dit is de enige bron voor de lijst op /artikelen
// en voor de artikelpagina's op /artikelen/<slug>.
//
// Een nieuw artikel = één blok hieronder. Regels:
// - Geen medische claims. Laat teksten over gezondheid eerst nakijken.
// - `concept: true` = nog niet klaar. Zo'n artikel staat NIET op de live site;
//   je ziet het alleen op de eigen computer (met een duidelijk label "Concept").
// - `pad` = het artikel heeft al een eigen pagina op de site (zoals
//   "Waarom krachttraining"). De lijst linkt daar dan naartoe.
// - `categorie` = onder welk kopje het artikel op /artikelen staat. De volgorde
//   van de kopjes staat in CATEGORIEEN hieronder.
// - `bronnen` = waar de feiten vandaan komen. Elke bewering in een artikel moet
//   in een van de bronnen terug te vinden zijn. Niets verzinnen.

export type ArtikelBlok = { kop?: string; tekst: string };

export type ArtikelBron = {
  titel: string;
  uitgever: string; // organisatie of tijdschrift
  jaar: string; // jaar van uitgave, of wanneer de pagina is bekeken
  url: string;
};

export const CATEGORIEEN = [
  'Spieren en trainen',
  'Voeding',
  'Vitamines en mineralen',
  'Botten en balans',
  'Slaap en herstel',
  'Hoofd en stemming',
] as const;

export type ArtikelCategorie = (typeof CATEGORIEEN)[number];

export type Artikel = {
  slug: string;
  titel: string;
  samenvatting: string;
  categorie?: ArtikelCategorie;
  pad?: string;
  inhoud?: ArtikelBlok[];
  bronnen?: ArtikelBron[];
  concept?: boolean;
};

// Bronnen die in meer artikelen terugkomen.
const BRON_BEWEEGRICHTLIJNEN: ArtikelBron = {
  titel: 'Beweegrichtlijnen 2017 (advies nr. 2017/08)',
  uitgever: 'Gezondheidsraad',
  jaar: '2017',
  url: 'https://www.gezondheidsraad.nl/documenten/adviezen/2017/08/22/beweegrichtlijnen-2017',
};
const BRON_KRACHTTRAINING_COCHRANE: ArtikelBron = {
  titel: 'Progressive resistance strength training for improving physical function in older adults (Liu en Latham)',
  uitgever: 'Cochrane Database of Systematic Reviews',
  jaar: '2009',
  url: 'https://doi.org/10.1002/14651858.CD002759.pub2',
};
const BRON_HERSENSTICHTING_BEWEGEN: ArtikelBron = {
  titel: 'Bewegen en de hersenen',
  uitgever: 'Hersenstichting',
  jaar: '2025',
  url: 'https://www.hersenstichting.nl/gezonde-hersenen/bewegen/',
};
const BRON_THUISARTS_BOTTEN: ArtikelBron = {
  titel: 'Ik wil mijn botten sterker maken',
  uitgever: 'Thuisarts.nl (Nederlands Huisartsen Genootschap)',
  jaar: '2025',
  url: 'https://www.thuisarts.nl/botontkalking/ik-wil-mijn-botten-sterker-maken',
};
const BRON_VC_EIWIT: ArtikelBron = {
  titel: 'Eiwitten',
  uitgever: 'Voedingscentrum',
  jaar: 'bekeken december 2026',
  url: 'https://www.voedingscentrum.nl/encyclopedie/eiwitten.aspx',
};

const BRON_THUISARTS_VALLEN: ArtikelBron = {
  titel: 'Ik wil ervoor zorgen dat ik minder snel val',
  uitgever: 'Thuisarts.nl (Nederlands Huisartsen Genootschap)',
  jaar: '2026',
  url: 'https://www.thuisarts.nl/zorgen-dat-je-niet-valt/ik-wil-ervoor-zorgen-dat-ik-minder-snel-val',
};

const HUISARTS = 'Twijfel je, ben je ziek of gebruik je medicijnen? Overleg dan eerst met je huisarts.';

export const ARTIKELEN: Artikel[] = [
  {
    slug: 'waarom-krachttraining',
    titel: 'Waarom krachttraining zo goed voor je is',
    samenvatting: 'Wat onderzoek laat zien over krachttraining na je 55e, op een rij.',
    categorie: 'Spieren en trainen',
    pad: '/waarom-krachttraining',
  },
  {
    slug: 'voorbeeld-artikel',
    titel: 'Voorbeeld van een artikel',
    samenvatting: 'Dit is een plaatshouder. Zo ziet een artikel eruit zodra er tekst is.',
    concept: true,
    inhoud: [
      { tekst: 'Hier komt de inleiding van het artikel. Deze tekst is een plaatshouder.' },
      { kop: 'Een tussenkop', tekst: 'Hier komt een alinea. Deze tekst is een plaatshouder.' },
    ],
  },

  // ───────────── Eerste reeks (31 dec 2026). Alles nog concept: Dirk leest eerst. ─────────────

  {
    slug: 'spieren-en-ouder-worden-sarcopenie',
    titel: 'Spieren en ouder worden: wat is sarcopenie?',
    samenvatting:
      'Spieren worden met de jaren minder sterk. Artsen hebben daar een naam voor: sarcopenie. Wat houdt het in, en wat laat onderzoek zien over trainen?',
    categorie: 'Spieren en trainen',
    concept: true,
    inhoud: [
      {
        tekst:
          "Een pot die niet meer open wil. Een trap die zwaarder voelt dan vroeger. Opstaan uit een lage stoel waarbij je je handen nodig hebt. Het zijn kleine dingen, en veel mensen denken: dat hoort bij de leeftijd. Voor een deel is dat zo. Maar spieren reageren ook op latere leeftijd nog op wat je ermee doet. In dit artikel lees je wat sarcopenie is en wat onderzoek zegt over sterker worden.",
      },
      {
        kop: 'Wat is sarcopenie?',
        tekst:
          'Sarcopenie is het woord dat artsen gebruiken voor spieren die te weinig kracht en massa hebben. Een groep Europese deskundigen (de EWGSOP2) heeft in 2019 beschreven hoe artsen het vaststellen. Zij noemen sarcopenie een spierziekte. De oorzaak ligt in veranderingen in de spier die zich over een heel leven opbouwen. Het kan dus ook al beginnen voordat je oud bent.',
      },
      {
        kop: 'Kracht is het belangrijkste teken',
        tekst:
          'Vroeger keken artsen vooral naar de hoeveelheid spier. De Europese deskundigen zetten nu spierkracht voorop. Weinig kracht is het eerste teken. Meet de arts daarna ook weinig spiermassa of een mindere kwaliteit van de spier, dan is de diagnose bevestigd. Gaat dagelijks bewegen, zoals lopen, daarbij ook duidelijk moeilijker, dan spreken zij van ernstige sarcopenie. De deskundigen roepen zorgverleners op om er vroeg op te letten.',
      },
      {
        kop: 'Wat laat onderzoek over trainen zien?',
        tekst:
          'Er is veel onderzoek gedaan naar krachttraining bij ouderen. Onderzoekers van Cochrane legden 121 studies naast elkaar, met samen ongeveer 6.700 oudere deelnemers. In die studies trainden mensen met een weerstand die stap voor stap zwaarder werd. Het effect op spierkracht was groot. Opstaan uit een stoel ging duidelijk beter. Lopen ging iets sneller. Ook de Gezondheidsraad schrijft dat bewegen bij ouderen de spierkracht en de loopsnelheid verbetert.',
      },
      {
        kop: 'Hoe vaak?',
        tekst:
          'De Gezondheidsraad adviseert volwassenen en ouderen om minstens twee keer per week iets te doen dat spieren en botten sterker maakt. Voor ouderen het liefst samen met oefeningen voor de balans. Daarnaast is het advies om minstens 150 minuten per week matig intensief te bewegen, zoals wandelen of fietsen, en om niet te lang stil te zitten. De raad zegt er iets bemoedigends bij: de meeste winst boek je als je van weinig bewegen naar wel bewegen gaat.',
      },
      {
        kop: 'En eten?',
        tekst:
          'Je lichaam gebruikt eiwit om spieren op te bouwen. Het Voedingscentrum schrijft dat eiwit uit je eten nodig is om spierverlies te beperken, en dat bewegen onmisbaar is om spiermassa te behouden. Het een werkt dus niet zonder het ander. Hoeveel eiwit je nodig hebt, lees je in ons artikel over eiwit.',
      },
      {
        kop: 'Zo begin je rustig',
        tekst:
          'Je hoeft geen sportschool in. Bij onze oefeningen vind je bewegingen voor thuis, zoals de stoel-squat: rustig gaan zitten en weer opstaan. Begin met wat makkelijk gaat en bouw langzaam op. Wat spierpijn na het oefenen komt vaak voor. Doet een beweging pijn terwijl je oefent, stop dan. Wil je liever iemand die meekijkt, dan kun je via Blijf Sterk een trainer bij jou in de buurt zoeken.',
      },
      {
        kop: 'Wanneer naar de huisarts?',
        tekst:
          'Dit artikel is geen diagnose. Merk je dat je snel kracht verliest, dat je vaker valt of dat je zonder reden afvalt? Bespreek dat met je huisarts. Die kan kijken wat er speelt en je zo nodig doorsturen naar een fysiotherapeut of diëtist. ' +
          HUISARTS,
      },
    ],
    bronnen: [
      {
        titel: 'Sarcopenia: revised European consensus on definition and diagnosis (Cruz-Jentoft e.a., EWGSOP2)',
        uitgever: 'Age and Ageing',
        jaar: '2019',
        url: 'https://doi.org/10.1093/ageing/afy169',
      },
      BRON_KRACHTTRAINING_COCHRANE,
      BRON_BEWEEGRICHTLIJNEN,
      BRON_VC_EIWIT,
    ],
  },

  {
    slug: 'onderzoek-krachttraining-op-latere-leeftijd',
    titel: 'Krachttraining op latere leeftijd: wat zegt het onderzoek?',
    samenvatting:
      'Kun je na je 60e of 70e nog sterker worden? Er is veel onderzoek naar gedaan. De belangrijkste uitkomsten in gewone taal.',
    categorie: 'Spieren en trainen',
    concept: true,
    inhoud: [
      {
        tekst:
          'Veel mensen denken dat krachttraining iets is voor jonge mensen in een sportschool. Onderzoekers kijken daar anders naar. Juist bij ouderen is er veel onderzoek gedaan naar spieren trainen. In dit artikel lees je wat daar uit komt, en ook wat we nog niet zeker weten.',
      },
      {
        kop: 'Eerst: wat is krachttraining?',
        tekst:
          'Bij krachttraining laat je je spieren werken tegen een weerstand. Dat kan een gewicht zijn, een elastische band of je eigen lichaam. Opstaan uit een stoel is ook krachttraining: je benen tillen je hele lichaam. In onderzoek heet het vaak progressieve krachttraining. Progressief betekent dat de weerstand stap voor stap zwaarder wordt, zodat de spier steeds een beetje wordt uitgedaagd.',
      },
      {
        kop: 'Een groot overzicht: 121 studies',
        tekst:
          'Cochrane is een internationale groep onderzoekers die studies over één onderwerp verzamelt en streng beoordeelt. In 2009 deden zij dat voor krachttraining bij ouderen. Ze vonden 121 studies waarin deelnemers door loting in een groep werden ingedeeld. Samen ging het om ongeveer 6.700 ouderen.',
      },
      {
        kop: 'Wat kwam eruit?',
        tekst:
          'Het effect op spierkracht was groot. Deelnemers die trainden konden ook beter opstaan uit een stoel: daar was het effect matig tot groot. Lopen ging een beetje sneller. In het dagelijks leven ging het bewegen iets makkelijker; dat effect was klein. Mensen met artrose (slijtage van een gewricht) hadden na de training minder pijn. De onderzoekers concluderen dat deze vorm van training bij ouderen werkt om beter te kunnen bewegen.',
      },
      {
        kop: 'Is het veilig?',
        tekst:
          'Ook daar keken de onderzoekers naar. Spierpijn en gewrichtspijn kwamen vaak voor. Ernstige problemen waren zeldzaam, en geen daarvan kwam rechtstreeks door het trainen. Wel zeggen ze er eerlijk bij dat veel studies klachten slecht hebben bijgehouden. Daarom raden ze voorzichtigheid aan bij mensen die ziek zijn. Voor jou betekent dat: rustig beginnen, goed opbouwen en bij een ziekte eerst overleggen.',
      },
      {
        kop: 'Wat adviseert de Gezondheidsraad?',
        tekst:
          'De Gezondheidsraad heeft in 2017 al het onderzoek naar bewegen beoordeeld. Sinds dat advies horen spieren en botten sterker maken er officieel bij: minstens twee keer per week, voor ouderen samen met balansoefeningen. Volgens de raad verbetert bewegen bij ouderen de spierkracht en de loopsnelheid, en verlaagt het bij hen het risico op botbreuken. Wie veel beweegt, heeft volgens de raad ook minder vaak lichamelijke beperkingen. Toen het advies uitkwam, haalde ongeveer 45 procent van de Nederlanders de richtlijn.',
      },
      {
        kop: 'Wat weten we nog niet?',
        tekst:
          'Onderzoek geeft gemiddelden van groepen. Het zegt niet precies wat het voor jou doet. De ene persoon merkt snel verschil, de andere langzamer. En zoals gezegd zijn klachten niet overal goed geteld. Zie de uitkomsten dus als een stevige aanwijzing, niet als een belofte.',
      },
      {
        kop: 'Wat kun je ermee?',
        tekst:
          'De Gezondheidsraad vat het mooi samen: bewegen is goed, meer bewegen is beter. Je hoeft niet groot te beginnen. Twee keer per week een kwartier oefenen is al een begin. Bij onze oefeningen staan bewegingen voor benen, rug, armen en buik, met een band of een flesje water. Wil je begeleiding, dan kun je via Blijf Sterk een trainer in de buurt zoeken. ' +
          HUISARTS,
      },
    ],
    bronnen: [BRON_KRACHTTRAINING_COCHRANE, BRON_BEWEEGRICHTLIJNEN],
  },

  {
    slug: 'creatine-na-je-55e',
    titel: 'Creatine: wat is het en wat weten we erover?',
    samenvatting:
      'Creatine is een bekend supplement onder sporters. Er is ook onderzoek bij 55-plussers. Wat doet het, wat doet het niet, en waar moet je op letten?',
    categorie: 'Spieren en trainen',
    concept: true,
    inhoud: [
      {
        tekst:
          'Je ziet het steeds vaker in de winkel staan: creatine. Lang was het iets voor krachtsporters. Nu lees je ook dat het voor ouderen interessant zou zijn. Wat is ervan waar? We zetten op een rij wat het Voedingscentrum erover schrijft en wat onderzoek bij oudere mensen laat zien.',
      },
      {
        kop: 'Wat is creatine?',
        tekst:
          'Creatine is een stof die van nature in je lichaam zit. Je krijgt het ook binnen via vlees en vis. Je spieren bewaren het als een kleine voorraad snelle energie. Die voorraad gebruik je in de eerste seconden van een zware inspanning, zoals iets tillen of snel opstaan. Daarna schakelt je lichaam over op andere brandstof. Als supplement gaat het meestal om creatinemonohydraat.',
      },
      {
        kop: 'Wat schrijft het Voedingscentrum?',
        tekst:
          'Volgens het Voedingscentrum kan extra creatine sporters helpen bij korte, zware inspanning, zoals gewichtheffen of sprinten. Met een grotere voorraad herstel je sneller tussen twee inspanningen, waardoor je iets harder kunt trainen. Het effect is het grootst bij inspanningen die korter duren dan dertig seconden. Bij duursport, zoals lang wandelen of fietsen, is geen voordeel gevonden. Stop je met creatine, dan is de voorraad in je spieren na vier tot vijf weken weer zoals die was. En het werkt niet bij iedereen: bij ongeveer 30 procent van de mensen doet extra creatine niets voor de prestatie.',
      },
      {
        kop: 'Onderzoek bij oudere mensen',
        tekst:
          'In 2017 legden onderzoekers 22 studies naast elkaar, met samen 721 mannen en vrouwen. De gemiddelde leeftijd lag per studie tussen 57 en 70 jaar. Iedereen deed twee tot drie keer per week krachttraining, 7 tot 52 weken lang. De ene helft kreeg creatine, de andere helft een nepmiddel. De groep met creatine kreeg er gemiddeld ruim een kilo meer vetvrije massa bij dan de groep zonder. Vetvrije massa is alles in je lichaam behalve vet: spieren, maar ook vocht. Ook de kracht in armen en benen nam iets meer toe. Dat verschil in kracht was klein.',
      },
      {
        kop: 'Belangrijk: alleen samen met trainen',
        tekst:
          'In al die studies trainden de deelnemers. Het onderzoek zegt dus niets over creatine slikken zonder te oefenen. De training is de basis. Creatine was daar in deze studies een kleine aanvulling op. De onderzoekers schrijven zelf dat nog niet goed is uitgezocht hoe het effect precies ontstaat.',
      },
      {
        kop: 'Waar moet je op letten?',
        tekst:
          'Het Voedingscentrum noemt twee dingen. Je kunt 0,6 tot 2 kilo zwaarder worden, omdat je lichaam meer vocht vasthoudt. En sommige mensen krijgen last van hun maag of darmen. Verder schrijft het Voedingscentrum dat het gebruik niet schadelijk is, en raadt het sporters aan om eerst met een diëtist of sportdiëtist te praten.',
      },
      {
        kop: 'Ons advies: eerst de basis',
        tekst:
          'Wij geven geen advies over hoeveel je zou moeten nemen. Wij kennen geen officieel Nederlands advies dat 55-plussers creatine aanraadt. Begin daarom bij wat zeker helpt: regelmatig je spieren gebruiken en gewoon goed eten. Bij onze oefeningen kun je daar vandaag mee starten. Denk je toch aan creatine? Bespreek het dan eerst met je huisarts of een diëtist, zeker als je een ziekte hebt, bijvoorbeeld aan je nieren, of als je medicijnen gebruikt.',
      },
    ],
    bronnen: [
      {
        titel: 'Creatine',
        uitgever: 'Voedingscentrum',
        jaar: 'bekeken december 2026',
        url: 'https://www.voedingscentrum.nl/encyclopedie/creatine.aspx',
      },
      {
        titel:
          'Effect of creatine supplementation during resistance training on lean tissue mass and muscular strength in older adults: a meta-analysis (Chilibeck e.a.)',
        uitgever: 'Open Access Journal of Sports Medicine',
        jaar: '2017',
        url: 'https://doi.org/10.2147/OAJSM.S123529',
      },
    ],
  },

  {
    slug: 'eiwit-voor-je-spieren',
    titel: 'Eiwit: hoeveel heb je nodig voor je spieren?',
    samenvatting:
      'Eiwit is de bouwstof van je spieren. Hoeveel heb je per dag nodig, waar zit het in, en heb je na je 60e echt meer nodig?',
    categorie: 'Voeding',
    concept: true,
    inhoud: [
      {
        tekst:
          'Over eiwit hoor je veel. Op pakken yoghurt, brood en zelfs pudding staat tegenwoordig dat er extra eiwit in zit. Heb je dat nodig? In dit artikel lees je wat eiwit doet, hoeveel de Gezondheidsraad aanraadt en hoe je daar met gewoon eten aan komt.',
      },
      {
        kop: 'Wat doet eiwit?',
        tekst:
          'Eiwit bestaat uit kleine bouwstenen: aminozuren. Je lichaam gebruikt ze om cellen en weefsels op te bouwen, zoals je spieren. Dat bouwen gaat altijd door. Volgens het Voedingscentrum vervangt je lichaam elke dag ongeveer 200 tot 300 gram van zijn eigen eiwit. Negen aminozuren kan je lichaam niet zelf maken. Die moeten uit je eten komen.',
      },
      {
        kop: 'Hoeveel heb je nodig?',
        tekst:
          'De Gezondheidsraad heeft de norm in 2021 opnieuw bekeken. Voor volwassenen geldt gemiddeld 0,83 gram eiwit per kilo lichaamsgewicht per dag. Weeg je 70 kilo, dan is dat ongeveer 58 gram per dag. Het Voedingscentrum noemt als richtgetal voor 70-plussers 52 gram per dag voor vrouwen en 61 gram voor mannen.',
      },
      {
        kop: 'Hebben ouderen meer nodig?',
        tekst:
          'Dat lees je vaak, en sommige landen gebruiken voor 60-plussers inderdaad een hogere norm. De Gezondheidsraad heeft het onderzoek bekeken en vindt geen overtuigend bewijs dat alle ouderen meer nodig hebben. Voor gezonde ouderen geldt dus dezelfde 0,83 gram per kilo. Wel zegt de raad dat sommige groepen baat kunnen hebben bij meer eiwit, zoals kwetsbare of ondervoede ouderen. Val je af zonder dat je dat wilt, of eet je al een tijd weinig? Dan is dat een reden om met je huisarts of een diëtist te praten.',
      },
      {
        kop: 'Minder trek, even veel eiwit nodig',
        tekst:
          'Rond je zestigste heeft je lichaam minder energie nodig dan vroeger, schrijft het Voedingscentrum. Veel mensen gaan dan vanzelf wat minder eten. Je behoefte aan eiwit blijft wel gelijk. Het helpt dus om bij elke maaltijd iets te kiezen waar eiwit in zit.',
      },
      {
        kop: 'Waar zit eiwit in?',
        tekst:
          'In veel gewone producten. Dierlijk: melk, yoghurt en kwark, kaas, eieren, vis, kip en vlees. Plantaardig: bonen, linzen en kikkererwten, tofu en tempé, noten, sojadrink, en ook brood en andere graanproducten. Een bord met brood en ei, een schaaltje kwark of een maaltijd met bonen telt allemaal mee.',
      },
      {
        kop: 'Eet je weinig of geen dierlijke producten?',
        tekst:
          'Plantaardig eiwit bevat soms minder van bepaalde aminozuren en is soms wat moeilijker te verteren. Daarom is afwisselen slim: granen en peulvruchten vullen elkaar goed aan. Denk aan brood met hummus of rijst met bonen. Wie helemaal plantaardig eet, krijgt van de Gezondheidsraad het advies om 30 procent meer eiwit te eten: 1,08 gram per kilo per dag. Eet je wel zuivel, ei of vis, dan heb je niet meer nodig dan anderen.',
      },
      {
        kop: 'Kan het ook te veel zijn?',
        tekst:
          'Volgens het Voedingscentrum zijn er geen duidelijke aanwijzingen dat veel eiwit schadelijk is voor gezonde volwassenen. Tot twee keer de aanbevolen hoeveelheid wordt als veilig gezien. Maar meer is niet vanzelf beter. Wie gezond is en gevarieerd eet, kan de aanbevolen hoeveelheid met gewoon eten halen.',
      },
      {
        kop: 'Eiwit en bewegen horen bij elkaar',
        tekst:
          'Eiwit eten alleen maakt je spieren niet sterker. Het Voedingscentrum schrijft dat bewegen onmisbaar is om spiermassa te behouden. Je spieren hebben een reden nodig om sterk te blijven. Die geef je ze door ze te gebruiken, bijvoorbeeld met onze oefeningen voor thuis. Heb je een ziekte of volg je een dieet op advies van een arts of diëtist? Overleg dan eerst voordat je je eten aanpast.',
      },
    ],
    bronnen: [
      BRON_VC_EIWIT,
      {
        titel: 'Voedingsnormen voor eiwitten',
        uitgever: 'Gezondheidsraad',
        jaar: '2021',
        url: 'https://www.gezondheidsraad.nl/documenten/adviezen/2021/03/02/voedingsnormen-voor-eiwitten',
      },
    ],
  },

  {
    slug: 'vis-en-omega-3',
    titel: 'Vis en omega-3: wat heb je eraan?',
    samenvatting:
      'Eén keer per week vis, het liefst vette vis. Waarom is dat het advies, wat zijn omega-3-vetzuren, en hoe zit het met capsules?',
    categorie: 'Voeding',
    concept: true,
    inhoud: [
      {
        tekst:
          'Omega-3 klinkt als iets uit een laboratorium, maar het zit gewoon in je eten. In haring, in zalm, in walnoten en in lijnzaad. In dit artikel lees je wat het is, wat het advies is over vis en wat we weten over capsules met visolie.',
      },
      {
        kop: 'Wat is omega-3?',
        tekst:
          'Omega-3 is een groep vetzuren: kleine onderdelen van vet. Er zijn drie bekende soorten. ALA komt uit planten. Het zit vooral in lijnzaadolie, en ook in raapzaadolie, sojaolie, walnoten, pitten en zaden. Je lichaam kan ALA niet zelf maken. EPA en DHA heten ook wel visvetzuren. Je lichaam kan ze uit ALA maken, maar alleen in kleine hoeveelheden. Ze zitten in vis, vooral in vette vis, en in schaal- en schelpdieren.',
      },
      {
        kop: 'Het advies: één keer per week vis',
        tekst:
          'Het Voedingscentrum adviseert om één keer per week vis te eten, ongeveer 100 gram, en dan het liefst vette vis. Daarmee kom je aan de aanbevolen 200 milligram visvetzuren per dag. Vette vis is bijvoorbeeld haring, zalm, sardines, forel en bokking. Kabeljauw, schol, koolvis en tonijn zijn magere vis: ook goed, maar er zitten minder visvetzuren in. Verse vis, vis uit de diepvries en vis uit blik zijn alle drie prima.',
      },
      {
        kop: 'Wat laat onderzoek zien?',
        tekst:
          'De Gezondheidsraad heeft het onderzoek naar vis in 2025 opnieuw beoordeeld. De raad concludeert dat mensen die vis eten minder kans hebben op hartziekten, vooral bij vette vis. Het is volgens de raad ook aannemelijk dat vis eten samenhangt met een kleinere kans op een beroerte en op achteruitgang van het geheugen. Dat gaat over vis als onderdeel van je eten, niet over losse capsules. Vis levert bovendien eiwit, vitamine B12 en jodium, en vette vis ook vitamine D.',
      },
      {
        kop: 'En capsules met visolie?',
        tekst:
          'Daar is het beeld minder duidelijk. Volgens het Voedingscentrum is er onvoldoende bewijs dat omega-3-supplementen helpen tegen somberheid, dementie of reuma. Bij mensen die al een hart- of vaatziekte hebben, of daar een hoog risico op lopen, is in onderzoek wel een gunstig effect gezien. Dat is iets om met je arts te bespreken, niet om zelf mee te beginnen. Hoge doseringen hebben ook nadelen: ze kunnen hartritmestoornissen verergeren. Het Voedingscentrum raadt daarom aan niet meer te nemen dan de aanbevolen hoeveelheid.',
      },
      {
        kop: 'Gebruik je bloedverdunners?',
        tekst:
          'Vanaf enkele grammen visvetzuren per dag stolt je bloed langzamer. Het Voedingscentrum adviseert om bij meer dan 1 gram EPA en DHA per dag eerst met je arts te overleggen als je bloedverdunners gebruikt. Met één keer per week vis zit je daar ver onder.',
      },
      {
        kop: 'Eet je geen vis?',
        tekst:
          'Dan kun je ALA uit planten halen: een scheutje lijnzaadolie of raapzaadolie, een handje walnoten. EPA en DHA kun je uit een supplement halen, bijvoorbeeld algenolie. Vissen halen hun omega-3 zelf ook uit algen. Het Voedingscentrum zegt er eerlijk bij dat nog niet goed is onderzocht of zo een supplement hetzelfde doet als vis eten.',
      },
      {
        kop: 'Let op de soort vis',
        tekst:
          'Niet alle vis wordt gevangen of gekweekt op een manier die de zee spaart. Het Voedingscentrum raadt aan duurzame vis te kiezen en niet meer te eten dan het advies. Op de verpakking kun je letten op de keurmerken MSC (wilde vis) en ASC (kweekvis). De VISwijzer laat per soort zien wat een goede keuze is. Paling staat daar bijvoorbeeld op rood.',
      },
      {
        kop: 'Kort samengevat',
        tekst:
          'Eén keer per week een stuk vette vis is voor de meeste mensen genoeg. Een haring bij de kraam of een blikje sardines op brood telt gewoon mee. Capsules zijn voor de meeste mensen niet nodig. ' +
          HUISARTS,
      },
    ],
    bronnen: [
      {
        titel: 'Omega-3 en omega-6',
        uitgever: 'Voedingscentrum',
        jaar: 'bekeken december 2026',
        url: 'https://www.voedingscentrum.nl/encyclopedie/omega-3.aspx',
      },
      {
        titel: 'Vis en schaal- en schelpdieren',
        uitgever: 'Voedingscentrum',
        jaar: 'bekeken december 2026',
        url: 'https://www.voedingscentrum.nl/encyclopedie/vis.aspx',
      },
    ],
  },

  {
    slug: 'vitamine-d',
    titel: 'Vitamine D: de vitamine van de zon',
    samenvatting:
      'Vitamine D helpt je botten en spieren. Je maakt het zelf aan in de zon. Wie krijgt het advies om elke dag wat extra te nemen, en hoeveel?',
    categorie: 'Vitamines en mineralen',
    concept: true,
    inhoud: [
      {
        tekst:
          'Vitamine D is een bijzondere vitamine: je lichaam maakt haar zelf, in je huid, onder invloed van zonlicht. Toch krijgen veel 55-plussers het advies om elke dag een beetje extra te nemen. In dit artikel lees je waarom, en hoeveel de Gezondheidsraad adviseert.',
      },
      {
        kop: 'Wat doet vitamine D?',
        tekst:
          'Vitamine D zorgt ervoor dat je lichaam calcium (kalk) uit je eten goed opneemt en vastlegt in je botten en tanden. Het speelt ook een rol bij de werking van je spieren en bij je afweer. Krijg je lange tijd te weinig binnen, dan kunnen volgens het Voedingscentrum op den duur je botten brozer en je spieren zwakker worden.',
      },
      {
        kop: 'Zon is de belangrijkste bron',
        tekst:
          'Het advies van het Voedingscentrum is om van maart tot en met oktober elke dag een kwartier tot een half uur buiten te zijn, tussen 11 en 3 uur, met in elk geval je gezicht en handen onbedekt. Dat werkt ook op een bewolkte dag. Laat je huid niet verbranden. In de wintermaanden staat de zon in Nederland te laag om vitamine D te maken. Je lichaam gebruikt dan de voorraad die je in de zomer hebt opgebouwd.',
      },
      {
        kop: 'En je eten?',
        tekst:
          'Uit eten haal je maar een klein deel. Vitamine D zit vooral in vette vis, zoals zalm en forel, en een beetje in eieren en vlees. In Nederland wordt het toegevoegd aan halvarine, margarine en bak- en braadproducten. Aan olie niet.',
      },
      {
        kop: 'Wie krijgt het advies om extra te nemen?',
        tekst:
          'De Gezondheidsraad adviseert een aantal groepen om elke dag een supplement te nemen. Voor 55-plussers zijn dit de belangrijkste. Vrouwen van 50 tot en met 69 jaar: 10 microgram per dag. Iedereen van 70 jaar en ouder: 20 microgram per dag. Mensen tot 70 jaar met een donkere of getinte huid: 10 microgram per dag. En mensen tot 70 jaar die overdag weinig buiten komen of buiten hun huid bedekken: 10 microgram per dag. Ben je een man onder de 70 en hoor je niet bij een van deze groepen, dan geldt dit advies niet voor jou.',
      },
      {
        kop: 'Waarom juist vanaf deze leeftijd?',
        tekst:
          'Thuisarts, de website van de huisartsen, legt uit dat de kans op botontkalking groter wordt bij vrouwen na de overgang en bij iedereen boven de 70. Volgens het Voedingscentrum verkleint een supplement bij ouderen de kans op vallen en op botbreuken.',
      },
      {
        kop: 'Meer is niet beter',
        tekst:
          'Het Voedingscentrum is daar duidelijk over: neem niet meer dan het advies, want extra levert geen extra gezondheid op. Kijk op het etiket naar het aantal microgram. Dat staat er als µg of mcg. Let ook op als je al een multivitamine gebruikt: daar zit vaak al vitamine D in. De veilige bovengrens voor volwassenen is 100 microgram per dag. Wie daar lang boven zit, kan last krijgen van kalkafzetting en schade aan de nieren. Thuisarts waarschuwt bovendien dat te veel vitamine D je spieren tijdelijk zwakker kan maken, waardoor je juist sneller valt.',
      },
      {
        kop: 'Wat vitamine D niet doet',
        tekst:
          'Rond vitamine D gaan veel verhalen. Volgens Thuisarts komen vermoeidheid, duizeligheid, somberheid en dementie niet door te weinig vitamine D. Er is ook geen bewijs dat extra vitamine D je geheugen beter maakt. Een bloedtest is bijna nooit nodig.',
      },
      {
        kop: 'Wat kun je zelf doen?',
        tekst:
          'Kom elke dag even buiten. Een wandeling rond het middaguur is goed voor je vitamine D en meteen voor je benen. Hoor je bij een van de groepen hierboven, neem dan elke dag de aanbevolen hoeveelheid. Vitamine D3 heeft de voorkeur. ' +
          HUISARTS,
      },
    ],
    bronnen: [
      {
        titel: 'Vitamine D',
        uitgever: 'Voedingscentrum',
        jaar: 'bekeken december 2026',
        url: 'https://www.voedingscentrum.nl/encyclopedie/vitamine-d.aspx',
      },
      {
        titel: 'Heb ik extra vitamine D nodig?',
        uitgever: 'Thuisarts.nl (Nederlands Huisartsen Genootschap)',
        jaar: '2026',
        url: 'https://www.thuisarts.nl/vitamine-d/ik-heb-misschien-extra-vitamine-d-nodig',
      },
      BRON_THUISARTS_BOTTEN,
    ],
  },

  {
    slug: 'vitamine-b12',
    titel: 'Vitamine B12: waarom het na je 55e aandacht verdient',
    samenvatting:
      'Vitamine B12 is nodig voor je bloed en je zenuwen. Met de jaren neemt je lichaam het soms minder goed op. Waar zit het in en wanneer ga je naar de huisarts?',
    categorie: 'Vitamines en mineralen',
    concept: true,
    inhoud: [
      {
        tekst:
          'Vitamine B12 is een vitamine waar je weinig van nodig hebt, maar die wel belangrijk werk doet. De meeste mensen krijgen er genoeg van binnen, en een tekort komt volgens het Voedingscentrum zelden voor. Toch is het goed om te weten hoe het zit, omdat de opname met de leeftijd kan veranderen.',
      },
      {
        kop: 'Wat doet vitamine B12?',
        tekst:
          'Je lichaam heeft B12 nodig om rode bloedcellen te maken. Die vervoeren zuurstof door je lichaam. Daarnaast is B12 belangrijk voor een goede werking van je zenuwen.',
      },
      {
        kop: 'Waar zit het in?',
        tekst:
          'Van nature alleen in dierlijke producten: melk en yoghurt, kaas, eieren, vis en vlees. Een stuk zalm van 100 gram levert ongeveer 4 microgram. Een ei levert 0,8 microgram en een glas halfvolle melk 0,7. Volwassenen hebben 2,8 microgram per dag nodig. Met gewoon gevarieerd eten haal je dat. In zeewier en algen zit ook B12, maar voor een groot deel in een vorm die je lichaam slecht kan gebruiken.',
      },
      {
        kop: 'Waarom verandert het met de leeftijd?',
        tekst:
          'B12 zit in je eten vast aan eiwit. Maagzuur maakt het los. Daarna koppelt het zich aan een stofje uit je maag, en pas dan kan je darm het opnemen. Dat is een heel traject. Volgens het Voedingscentrum maakt je maag met de jaren minder maagzuur. Thuisarts schrijft dat vooral oudere mensen een ontsteking van het maagslijmvlies kunnen krijgen waardoor er minder maagzuur is. Er komt dan minder B12 in je bloed, ook als je goed eet.',
      },
      {
        kop: 'Medicijnen kunnen meespelen',
        tekst:
          'Thuisarts noemt twee soorten medicijnen die de kans op een tekort groter maken: maagzuurremmers, zoals omeprazol, en metformine, een medicijn bij diabetes. Gebruik je een van beide? Stop er dan niet zelf mee. Bespreek het met je huisarts als je klachten hebt die bij een tekort kunnen passen. Ook elke dag veel alcohol drinken en weinig eten maakt de kans groter.',
      },
      {
        kop: 'Eet je plantaardig?',
        tekst:
          'Dan krijg je uit gewoon eten geen B12 binnen. Het advies voor mensen die helemaal plantaardig eten is: gebruik producten waar B12 aan is toegevoegd, verspreid over de dag, en neem daarnaast elke dag een supplement met 2,8 microgram.',
      },
      {
        kop: 'Hoe merk je een tekort?',
        tekst:
          'Een tekort ontstaat langzaam. Je lever heeft een grote voorraad, en het kan jaren duren voor die op is. Klachten die erbij kunnen passen zijn moeheid, snel buiten adem zijn, duizeligheid en oorsuizen. Dat komt door bloedarmoede. Ook je zenuwen kunnen meedoen: tintelingen in handen of voeten, minder gevoel in je vingers of tenen, of een slechter evenwicht. Let op: deze klachten kunnen ook heel andere oorzaken hebben. Alleen je huisarts kan met bloedonderzoek vaststellen of het om B12 gaat.',
      },
      {
        kop: 'Heeft een supplement zin?',
        tekst:
          'Volgens het Voedingscentrum hebben de meeste mensen geen supplement nodig, en levert extra B12 geen extra gezondheid op. Neem je er toch een, dan is het advies om niet boven 100 procent van de aanbevolen hoeveelheid uit te komen. Dat is 2,8 microgram per dag. Er is geen bovengrens vastgesteld en er zijn geen nadelige gevolgen bekend van te veel. Bij een echt tekort schrijft de huisarts een veel hogere dosering voor, als tablet of soms als injectie. Dat is een behandeling, en die spreek je met je arts af.',
      },
      {
        kop: 'Wat kun je zelf doen?',
        tekst:
          'Eet gevarieerd, met zuivel, ei, vis of vlees, of met producten waar B12 aan is toegevoegd. Drink weinig of geen alcohol. Herken je de klachten hierboven, of gebruik je al lang maagzuurremmers of metformine en voel je je niet goed? Maak dan een afspraak. ' +
          HUISARTS,
      },
    ],
    bronnen: [
      {
        titel: 'Vitamine B12',
        uitgever: 'Voedingscentrum',
        jaar: 'bekeken december 2026',
        url: 'https://www.voedingscentrum.nl/encyclopedie/vitamine-b12.aspx',
      },
      {
        titel: 'Ik heb misschien een vitamine B12-tekort, wat kan ik doen?',
        uitgever: 'Thuisarts.nl (Nederlands Huisartsen Genootschap)',
        jaar: '2026',
        url: 'https://www.thuisarts.nl/vitamine-b12/ik-heb-misschien-te-weinig-vitamine-b12',
      },
    ],
  },

  {
    slug: 'magnesium-en-spierkramp',
    titel: 'Magnesium: helpt het tegen kramp?',
    samenvatting:
      'Magnesium is nodig voor je spieren en zenuwen. Veel mensen slikken het tegen kramp in de kuiten. Wat zegt onderzoek, en waar zit het in?',
    categorie: 'Vitamines en mineralen',
    concept: true,
    inhoud: [
      {
        tekst:
          "Je wordt 's nachts wakker met een kuit die keihard samentrekt. Het is een van de meest gehoorde redenen om magnesium te gaan slikken. In dit artikel lees je wat magnesium doet, waar het in zit en wat onderzoek zegt over magnesium en kramp.",
      },
      {
        kop: 'Wat doet magnesium?',
        tekst:
          'Magnesium is een mineraal. Je lichaam gebruikt het bij de opbouw van botten en spieren. Het helpt bij het doorgeven van prikkels in je spieren en zenuwen, zodat een spier kan aanspannen en weer ontspannen. Het is ook nodig om in je cellen energie vrij te maken. Ongeveer de helft van al het magnesium in je lichaam zit in je botten en tanden.',
      },
      {
        kop: 'Hoeveel heb je nodig?',
        tekst:
          'De richtlijn voor volwassenen is 350 milligram per dag voor mannen en 300 milligram voor vrouwen. Kom je een dag wat lager uit, dan is dat niet erg: de richtlijn ligt hoger dan wat de meeste mensen echt nodig hebben.',
      },
      {
        kop: 'Waar zit het in?',
        tekst:
          'In heel gewone dingen. Een handje ongezouten noten levert ongeveer 54 milligram. Een schep gekookte spinazie van 50 gram 39. Een snee volkorenbrood 19, een glas halfvolle melk 18 en een stukje kipfilet 25. Ook andere volkoren graanproducten, groente en zelfs water doen mee. Wie gevarieerd eet met volkoren brood, groente en af en toe noten, komt een heel eind.',
      },
      {
        kop: 'Komt een tekort vaak voor?',
        tekst:
          'Volgens het Voedingscentrum niet snel, juist omdat magnesium in zoveel producten zit. Een tekort kan ontstaan als je nieren of darmen niet goed werken. Klachten die erbij kunnen horen zijn lusteloosheid, moeheid en spierkrampen. Het is wel lastig vast te stellen: maar ongeveer 1 procent van het magnesium zit in je bloed, dus een bloedtest zegt weinig.',
      },
      {
        kop: 'Helpt extra magnesium tegen kramp?',
        tekst:
          'Onderzoekers van Cochrane hebben dat in 2020 uitgezocht. Ze verzamelden 11 studies met samen 735 deelnemers. In vijf daarvan ging het om volwassenen, vooral ouderen, met kramp zonder duidelijke oorzaak. De uitkomst valt tegen: mensen die magnesium kregen, hadden na vier weken niet duidelijk minder kramp dan mensen die een nepmiddel kregen. Ook de kramp zelf was niet minder hevig of korter. De onderzoekers concluderen dat het onwaarschijnlijk is dat magnesium bij ouderen merkbaar helpt om kramp te voorkomen. Naar kramp tijdens of na het sporten was geen enkele studie gevonden. Daarover weten we dus niets zeker.',
      },
      {
        kop: 'Kan extra magnesium kwaad?',
        tekst:
          'Uit eten krijg je niet te veel binnen. Met supplementen kan dat wel. De veilige bovengrens voor magnesium uit supplementen is 250 milligram per dag. Daarboven kun je darmklachten krijgen, zoals diarree. In het Cochrane-onderzoek kwam diarree ook vaker voor bij de mensen die magnesium slikten. Thuisarts schrijft bovendien dat je voor je botten geen extra magnesium hoeft te slikken: je krijgt genoeg binnen met eten en drinken.',
      },
      {
        kop: 'Wat kun je wel doen bij kramp?',
        tekst:
          'Dit artikel gaat over magnesium, niet over alle oorzaken van kramp. Heb je vaak kramp, wordt het erger of slaap je er slecht door? Bespreek het dan met je huisarts. Kramp kan verschillende oorzaken hebben. Slik je al magnesium en merk je er zelf baat bij, blijf dan in elk geval onder de bovengrens. ' +
          HUISARTS,
      },
    ],
    bronnen: [
      {
        titel: 'Magnesium',
        uitgever: 'Voedingscentrum',
        jaar: 'bekeken december 2026',
        url: 'https://www.voedingscentrum.nl/encyclopedie/magnesium.aspx',
      },
      {
        titel: 'Magnesium for skeletal muscle cramps (Garrison e.a.)',
        uitgever: 'Cochrane Database of Systematic Reviews',
        jaar: '2020',
        url: 'https://doi.org/10.1002/14651858.CD009402.pub3',
      },
      BRON_THUISARTS_BOTTEN,
    ],
  },

  {
    slug: 'sterke-botten',
    titel: 'Sterke botten: bewegen, kalk en buitenlucht',
    samenvatting:
      'Botten zijn levend weefsel. Ze worden steviger als je ze belast. Welke beweging helpt, hoeveel kalk heb je nodig en wat doet fietsen voor je botten?',
    categorie: 'Botten en balans',
    concept: true,
    inhoud: [
      {
        tekst:
          'Een bot lijkt iets hards dat altijd hetzelfde blijft. Dat klopt niet. Je botten worden je hele leven afgebroken en weer opgebouwd. Met de jaren verschuift die balans. In dit artikel lees je wat je zelf kunt doen om je botten stevig te houden.',
      },
      {
        kop: 'Wat gebeurt er met botten als je ouder wordt?',
        tekst:
          'Thuisarts, de website van de huisartsen, legt het zo uit: als je ouder wordt, breekt je lichaam meer bot af dan het opbouwt. Gaat dat te ver, dan heet het botontkalking of osteoporose. Je botten breken dan makkelijker. Bij vrouwen gaat dit sneller na de overgang, omdat er dan minder vrouwelijk hormoon is. Het lastige is dat je er meestal niets van voelt. Botontkalking doet geen pijn. Vaak merkt iemand het pas bij een breuk. Volgens Thuisarts breekt 1 op de 3 mensen van 50 jaar of ouder ooit een bot door botontkalking.',
      },
      {
        kop: 'Bewegen: botten houden van gewicht',
        tekst:
          'Botten worden steviger als ze gewicht dragen. De Gezondheidsraad noemt als botversterkend: bewegen waarbij je je eigen lichaamsgewicht draagt. Thuisarts geeft voorbeelden: traplopen, stevig wandelen, dansen, tennis en hardlopen. Ook spieroefeningen helpen. Ze maken je botten sterker, en ze zijn goed voor je evenwicht en je soepelheid. Daardoor val je minder snel. De Gezondheidsraad adviseert om minstens twee keer per week iets te doen dat spieren en botten versterkt.',
      },
      {
        kop: 'En fietsen en zwemmen?',
        tekst:
          'Dat is een verrassing voor veel mensen. Fietsen en zwemmen zijn gezond, maar volgens Thuisarts worden je botten er niet veel steviger van. Op de fiets en in het water draagt je lichaam zijn eigen gewicht namelijk niet. Dat geldt ook voor de elektrische fiets. Blijf dus vooral fietsen, en doe er iets bij waarbij je op je benen staat.',
      },
      {
        kop: 'Kalk: hoeveel heb je nodig?',
        tekst:
          'Calcium, in gewone taal kalk, is de bouwstof van je botten. De aanbevolen hoeveelheid per dag is 950 milligram voor mannen tot en met 69 jaar, 1.100 milligram voor vrouwen van 51 tot en met 69 jaar en 1.200 milligram voor iedereen van 70 jaar en ouder. Het zit vooral in melk, yoghurt, kaas en in sojadrink waar kalk aan is toegevoegd. Kleinere beetjes zitten in volkorenbrood, groene groente zoals boerenkool, noten (vooral amandelen), bonen en linzen. Thuisarts geeft een handig voorbeeld voor ongeveer 1.000 milligram: vier glazen melk, sojadrink of yoghurt op een dag. Of drie glazen en twee plakken kaas.',
      },
      {
        kop: 'Kalktabletten?',
        tekst:
          'Eet of drink je weinig van deze producten, bijvoorbeeld minder dan twee porties per dag? Dan kan de huisarts kalktabletten adviseren. Begin daar niet op eigen houtje mee. Te veel kalk is ook niet goed: de veilige bovengrens is 2.500 milligram per dag uit eten en supplementen samen. Daarboven neemt de kans op nierstenen toe.',
      },
      {
        kop: 'Buitenlucht en vitamine D',
        tekst:
          'Kalk komt alleen goed in je botten als je genoeg vitamine D hebt. Die maakt je huid aan in het zonlicht. Daarom is het advies: kom elke dag buiten. Voor vrouwen vanaf 50 jaar en voor iedereen vanaf 70 jaar geldt daarnaast het advies om elke dag extra vitamine D te nemen. Hoeveel, lees je in ons artikel over vitamine D.',
      },
      {
        kop: 'Niet roken, weinig alcohol, en overeind blijven',
        tekst:
          'Thuisarts raadt aan om te stoppen met roken en geen alcohol te drinken. En omdat een breuk bijna altijd begint met een val, hoort vallen voorkomen er ook bij. Dat begint met sterke benen en een goede balans.',
      },
      {
        kop: 'Wanneer naar de huisarts?',
        tekst:
          'Ben je ouder dan 60 en merk je dat je kleiner wordt of krommer gaat lopen? Heb je iets gebroken na een kleine val? Of heb je plotseling erge rugpijn? Maak dan een afspraak. De huisarts kan nagaan of je botontkalking hebt. Heb je al botontkalking, vraag dan welke oefeningen voor jou veilig zijn voordat je begint. Bij onze oefeningen vind je bewegingen waarbij je op je benen staat, zoals de stoel-squat en kuitheffingen.',
      },
    ],
    bronnen: [
      BRON_THUISARTS_BOTTEN,
      {
        titel: 'Ik heb botontkalking',
        uitgever: 'Thuisarts.nl (Nederlands Huisartsen Genootschap)',
        jaar: '2026',
        url: 'https://www.thuisarts.nl/botontkalking/ik-heb-botontkalking',
      },
      {
        titel: 'Calcium',
        uitgever: 'Voedingscentrum',
        jaar: 'bekeken december 2026',
        url: 'https://www.voedingscentrum.nl/encyclopedie/calcium.aspx',
      },
      BRON_BEWEEGRICHTLIJNEN,
    ],
  },

  {
    slug: 'balans-en-vallen-voorkomen',
    titel: 'Stevig op je benen: zo verklein je de kans op een val',
    samenvatting:
      'Elke vier minuten komt er in Nederland een 65-plusser op de spoedeisende hulp na een val. Onderzoek laat zien dat oefenen helpt. Wat kun je zelf doen?',
    categorie: 'Botten en balans',
    concept: true,
    inhoud: [
      {
        tekst:
          'Over vallen praat bijna niemand graag. Het voelt als iets voor heel oude mensen. Toch is het goed om er op tijd bij stil te staan. Niet om bang te worden, maar omdat je er echt iets aan kunt doen. Hoe eerder je begint, hoe makkelijker het gaat.',
      },
      {
        kop: 'Hoe vaak gebeurt het?',
        tekst:
          'VeiligheidNL houdt de cijfers bij. Elk jaar valt ongeveer een derde van alle 65-plussers. Bij 75-plussers is dat de helft. In 2024 kwamen 119.000 65-plussers na een val op de spoedeisende hulp terecht. Dat is er één per vier minuten. Ruim de helft van hen had iets gebroken. De meeste vallen gebeuren in en om het huis.',
      },
      {
        kop: 'Waarom val je makkelijker als je ouder wordt?',
        tekst:
          'Thuisarts noemt een aantal redenen. Je bent minder sterk en minder fit. Je ziet minder scherp. Je bent vaker duizelig. Je hebt eerder last van je voeten. En sommige medicijnen maken je minder alert. Vaak is het een optelsom. Het goede nieuws: aan een aantal van die dingen kun je iets doen.',
      },
      {
        kop: 'Wat laat onderzoek zien?',
        tekst:
          'Onderzoekers van Cochrane hebben in 2019 alle goede studies over oefenen en vallen bij elkaar gelegd. Het ging om 108 studies met samen ruim 23.000 thuiswonende ouderen. De uitkomst was duidelijk, en de onderzoekers noemen het bewijs sterk: in de groepen die oefenprogramma’s volgden werd minder vaak gevallen, en minder mensen vielen. Het ging vooral om oefeningen voor balans en voor dagelijkse bewegingen, zoals opstaan en lopen. Ook programma’s met een mix van oefeningen en tai chi lieten minder vallen zien. Of oefenen ook botbreuken scheelt, is minder zeker.',
      },
      {
        kop: 'Balans en kracht horen bij elkaar',
        tekst:
          'De Gezondheidsraad adviseert ouderen om minstens twee keer per week spieren en botten te versterken, samen met balansoefeningen. Sterke benen vangen een misstap beter op. Een goede balans zorgt dat die misstap minder vaak komt. Thuisarts raadt aan elke dag te bewegen, oefeningen voor evenwicht en kracht te doen, en eventueel een cursus valpreventie te volgen. Vraag ernaar bij je gemeente, huisarts of fysiotherapeut.',
      },
      {
        kop: 'Je huis nalopen',
        tekst:
          'Loop eens door je huis met de ogen van een bezoeker. Thuisarts geeft deze tips. Haal losse kleedjes en matjes weg. Leg een antislipmat in de douche. Zorg dat er geen snoeren over de vloer lopen. Zorg voor goed licht, ook als je er ’s nachts uit moet. Laat handgrepen plaatsen bij de wc en in de badkamer. Laat niets op de trap liggen. En pak een stevige huishoudtrap in plaats van een stoel of een krukje als je ergens bij moet.',
      },
      {
        kop: 'Ogen, schoenen en medicijnen',
        tekst:
          'Laat je ogen regelmatig controleren. Zet een leesbril af als je gaat lopen. Draag stevige, platte schoenen. Drink liever geen alcohol. En vraag je huisarts of apotheker om je medicijnen eens na te lopen. Plaspillen, middelen tegen hoge bloeddruk en slaappillen kunnen de kans op vallen groter maken. Stop nooit zelf met een medicijn. Overleg altijd eerst.',
      },
      {
        kop: 'Een klein begin',
        tekst:
          'Bij onze oefeningen staat een groep Benen en balans, met bewegingen zoals de stoel-squat, kuitheffingen en het been zijwaarts heffen. Zet er een stevige stoel of het aanrecht naast om je aan vast te houden. Twee keer per week tien minuten is een mooi begin. Voel je je onzeker, dan kan een trainer of fysiotherapeut de eerste keren met je meekijken.',
      },
      {
        kop: 'Wanneer naar de huisarts?',
        tekst:
          'Ben je gevallen en weet je niet waardoor? Val je vaker? Ben je vaak duizelig, of durf je door de angst om te vallen minder te doen? Bespreek het met je huisarts. Die kan samen met jou uitzoeken wat er speelt.',
      },
    ],
    bronnen: [
      {
        titel: 'Feiten en cijfers valongevallen 65-plussers 2024 (infographic)',
        uitgever: 'VeiligheidNL',
        jaar: '2025',
        url: 'https://www.veiligheid.nl/sites/default/files/2025-09/Infographic%20Valongevallen%202024.pdf',
      },
      {
        titel: 'Exercise for preventing falls in older people living in the community (Sherrington e.a.)',
        uitgever: 'Cochrane Database of Systematic Reviews',
        jaar: '2019',
        url: 'https://doi.org/10.1002/14651858.CD012424.pub2',
      },
      BRON_THUISARTS_VALLEN,
      BRON_BEWEEGRICHTLIJNEN,
    ],
  },

  {
    slug: 'slaap-en-herstel',
    titel: 'Goed slapen en herstellen als je ouder wordt',
    samenvatting:
      'Lichter slapen en vaker wakker worden hoort bij ouder worden. Wat is normaal, wat helpt om beter te slapen, en wat doet bewegen voor je nachtrust?',
    categorie: 'Slaap en herstel',
    concept: true,
    inhoud: [
      {
        tekst:
          "Vroeger sliep je in één ruk door. Nu word je een paar keer wakker en ben je 's ochtends vroeg op. Veel mensen maken zich daar zorgen over. Vaak is dat niet nodig. In dit artikel lees je wat normaal is, wat slaap voor je doet en welke gewoontes helpen.",
      },
      {
        kop: 'Wat is normaal op latere leeftijd?',
        tekst:
          'Volgens Thuisarts hebben de meeste volwassenen 7 tot 9 uur slaap nodig. Voor ouderen is dat 7 of 8 uur, en minder kan ook normaal zijn. Oudere mensen slapen korter en minder diep. Dat hoort bij het ouder worden. Inslapen mag ook langer duren: tot een uur is op oudere leeftijd nog gewoon. En drie of vier keer per nacht kort wakker worden is normaal. Vaak slaap je meer dan je denkt. Voel je je overdag redelijk fit en kun je doen wat je wilt doen? Dan slaap je genoeg.',
      },
      {
        kop: 'Wat doet slaap voor je?',
        tekst:
          'De Hersenstichting legt uit dat je hersenen tijdens de slaap als het ware worden schoongemaakt: afvalstoffen worden beter afgevoerd. Slaap helpt ook om te onthouden wat je overdag hebt geleerd. Op de korte termijn merk je goede slaap aan je energie, je concentratie, je geheugen en je humeur.',
      },
      {
        kop: 'Bewegen overdag helpt de nacht',
        tekst:
          'Wie overdag genoeg beweegt, valt makkelijker in slaap, schrijft de Hersenstichting. Bewegen helpt je lichaam om het ritme van slapen en wakker zijn te regelen. Volgens de Hersenstichting hebben juist ouderen daar veel baat bij. Eén kanttekening: doe zware inspanning niet vlak voor het slapen. Houd ongeveer twee uur ertussen, anders blijven je hersenen te actief. Rustig oefenen of wandelen kan gewoon eerder op de avond.',
      },
      {
        kop: 'Daglicht en vaste tijden',
        tekst:
          "Je lichaam heeft een eigen klok. Die loopt het best gelijk met daglicht. Thuisarts adviseert om elke dag een uur buiten te zijn, het liefst in de ochtend. Sta elke dag rond dezelfde tijd op, ook in het weekend en ook na een slechte nacht. Ga rond dezelfde tijd naar bed. Blijf niet langer dan acht uur in bed liggen. Dim 's avonds het licht.",
      },
      {
        kop: 'Koffie, alcohol en eten',
        tekst:
          'Cafeïne werkt lang door. Thuisarts raadt aan om in de zes uur voor het slapen geen koffie, zwarte of groene thee, cola of ijsthee te drinken. Alcohol lijkt te helpen omdat je er sneller van in slaap valt. Maar je slaapt er minder diep door en wordt minder uitgerust wakker. Eet in de twee uur voor het slapen geen zware maaltijd. Iets kleins, zoals een schaaltje kwark of een stuk fruit, kan wel.',
      },
      {
        kop: 'Schermen en een rustig einde van de dag',
        tekst:
          'Leg je telefoon of tablet één tot twee uur voor het slapen weg, en zet de televisie een half uur van tevoren uit. Doe het laatste half uur iets rustigs, elke avond ongeveer hetzelfde. Houd je slaapkamer donker, koel en stil.',
      },
      {
        kop: 'Een dutje?',
        tekst:
          'Dat mag, maar houd het kort. Een lang dutje haalt de slaapdruk weg, waardoor je ’s avonds minder makkelijk inslaapt. De Hersenstichting adviseert korter dan twintig minuten, en vroeg op de dag.',
      },
      {
        kop: 'Liever geen pillen',
        tekst:
          'Thuisarts is daar duidelijk over. Slaappillen maken de slaap slechter, hebben bijwerkingen en je raakt er snel aan gewend. Bij ouderen maken ze ook de kans op vallen groter, bijvoorbeeld als je er ’s nachts uit moet. Melatonine en valeriaan helpen volgens Thuisarts niet om beter te slapen. Gebruik je nu slaapmiddelen? Stop er niet zelf mee, maar bespreek het met je huisarts.',
      },
      {
        kop: 'Herstel hoort bij trainen',
        tekst:
          'Je lichaam heeft tijd nodig om te herstellen van inspanning. De Gezondheidsraad adviseert om het bewegen te verspreiden over meerdere dagen van de week. Je hoeft dus niet elke dag dezelfde spieren te oefenen. De Hersenstichting geeft een duidelijk signaal om op te letten: houd je spierpijn of moeheid die niet overgaat, ook niet na rustdagen, dan doe je mogelijk te veel. Neem dan gas terug en vraag advies aan je huisarts of fysiotherapeut.',
      },
      {
        kop: 'Wanneer naar de huisarts?',
        tekst:
          'Helpen deze gewoontes na een paar weken niet genoeg? Ben je overdag erg moe? Of lig je wakker van zorgen of somberheid? Maak dan een afspraak. De huisarts kan samen met jou een behandeling kiezen. ' +
          HUISARTS,
      },
    ],
    bronnen: [
      {
        titel: 'Slaap en de hersenen',
        uitgever: 'Hersenstichting',
        jaar: '2025',
        url: 'https://www.hersenstichting.nl/gezonde-hersenen/slaap/',
      },
      {
        titel: 'Ik slaap slecht. Wat kan het zijn?',
        uitgever: 'Thuisarts.nl (Nederlands Huisartsen Genootschap)',
        jaar: '2026',
        url: 'https://www.thuisarts.nl/slecht-slapen/ik-slaap-slecht-wat-kan-zijn',
      },
      {
        titel: 'Ik wil beter slapen: slaapadviezen',
        uitgever: 'Thuisarts.nl (Nederlands Huisartsen Genootschap)',
        jaar: '2024',
        url: 'https://www.thuisarts.nl/slecht-slapen/ik-wil-beter-slapen-slaapadviezen',
      },
      BRON_THUISARTS_VALLEN,
      BRON_HERSENSTICHTING_BEWEGEN,
      BRON_BEWEEGRICHTLIJNEN,
    ],
  },

  {
    slug: 'bewegen-stemming-en-geheugen',
    titel: 'Sterke spieren, helder hoofd: bewegen, stemming en geheugen',
    samenvatting:
      'Bewegen doet meer dan je spieren sterker maken. Onderzoek laat ook een verband zien met hoe je je voelt en met je geheugen. Wat weten we, en wat nog niet?',
    categorie: 'Hoofd en stemming',
    concept: true,
    inhoud: [
      {
        tekst:
          'Na een wandeling of een kwartier oefenen voel je je vaak net wat beter. Lichter in je hoofd, tevreden over jezelf. Is dat inbeelding? Onderzoekers denken van niet. Er is de laatste jaren veel onderzoek gedaan naar bewegen en het hoofd. In dit artikel lees je wat daar uit komt.',
      },
      {
        kop: 'Wat gebeurt er in je hoofd als je beweegt?',
        tekst:
          'De Hersenstichting noemt drie dingen. Als je regelmatig beweegt, stroomt je bloed beter. Je hersenen krijgen daardoor meer zuurstof en voedingsstoffen. Bewegen ondersteunt de aanmaak van nieuwe hersencellen en maakt de verbindingen tussen cellen sterker. En het helpt de boodschapperstoffen in je hersenen, zoals dopamine en serotonine. Die hebben te maken met plezier en stemming.',
      },
      {
        kop: 'Bewegen en je stemming',
        tekst:
          'De Gezondheidsraad heeft al het onderzoek naar bewegen beoordeeld. De conclusie: bij volwassenen en ouderen verlaagt bewegen het risico op depressieve klachten. De Hersenstichting schrijft dat bewegen je stemming verbetert en stress vermindert, vooral als je iets doet wat je prettig vindt, zoals wandelen of fietsen.',
      },
      {
        kop: 'En krachttraining?',
        tekst:
          'Ook daar is naar gekeken. In 2018 legden onderzoekers 33 studies naast elkaar, met samen 1.877 deelnemers. De ene groep deed krachttraining, de andere niet. In de groepen die trainden namen sombere klachten merkbaar meer af. Opvallend: het maakte niet uit of iemand gezond was of een ziekte had. Het maakte ook niet uit hoeveel er werd getraind. En mensen hoefden niet eerst sterker te worden om zich beter te voelen.',
      },
      {
        kop: 'Een eerlijke kanttekening',
        tekst:
          'De onderzoekers zijn zelf voorzichtig. De studies verschilden onderling veel. En in de studies die het strengst waren opgezet, was het effect kleiner. Er is dus beter onderzoek nodig. Krachttraining is geen behandeling tegen een depressie. Het is wel iets dat je erbij kunt doen, en dat past bij wat de Gezondheidsraad over bewegen zegt.',
      },
      {
        kop: 'Bewegen en je geheugen',
        tekst:
          'Onderzoekers hebben ook gekeken naar denken en onthouden bij mensen boven de 50. In een overzicht uit 2018 werden 39 studies samengenomen. Deelnemers die een beweegprogramma volgden, deden het gemiddeld beter op tests voor denken en geheugen dan deelnemers die dat niet deden. Dat gold voor duurtraining zoals stevig wandelen, voor krachttraining, voor een mix van beide en voor tai chi. Sessies van 45 tot 60 minuten, waarbij mensen zich redelijk moesten inspannen, hingen het duidelijkst samen met een beter resultaat. De onderzoekers raden aan om duurtraining en krachttraining te combineren.',
      },
      {
        kop: 'En op de lange termijn?',
        tekst:
          'De Gezondheidsraad schrijft dat veel bewegen bij ouderen samenhangt met een lager risico op achteruitgang van het denken en op dementie. Let op het woord samenhangt. Het betekent dat mensen die veel bewegen dit minder vaak krijgen. Het bewijst niet dat bewegen de enige reden is, en het is geen garantie voor één persoon.',
      },
      {
        kop: 'Samen bewegen',
        tekst:
          'De Hersenstichting wijst nog op iets anders: bewegen in een groep brengt je onder de mensen. Een vast wandelmaatje, een les in de buurt of oefenen met een trainer geeft een reden om de deur uit te gaan. Voor veel mensen is dat minstens zo belangrijk als de oefening zelf.',
      },
      {
        kop: 'Wat kun je ermee?',
        tekst:
          'Kies iets wat je leuk vindt, want dan houd je het vol. Begin klein: tien minuten is ook bewegen. Spreek een vast moment af, het liefst met iemand samen. De Gezondheidsraad adviseert 150 minuten per week matig intensief bewegen en twee keer per week iets voor je spieren. Bij onze oefeningen kun je thuis beginnen. Liever met begeleiding? Via Blijf Sterk kun je een trainer in de buurt zoeken.',
      },
      {
        kop: 'Wanneer naar de huisarts?',
        tekst:
          'Voel je je al langer dan een paar weken somber, heb je nergens zin in of maak je je zorgen over je geheugen? Wacht dan niet af en ga naar je huisarts. Bewegen kan helpen, maar het vervangt geen hulp. ' +
          HUISARTS,
      },
    ],
    bronnen: [
      BRON_HERSENSTICHTING_BEWEGEN,
      BRON_BEWEEGRICHTLIJNEN,
      {
        titel:
          'Association of Efficacy of Resistance Exercise Training With Depressive Symptoms: meta-analysis (Gordon e.a.)',
        uitgever: 'JAMA Psychiatry',
        jaar: '2018',
        url: 'https://doi.org/10.1001/jamapsychiatry.2018.0572',
      },
      {
        titel:
          'Exercise interventions for cognitive function in adults older than 50: a systematic review with meta-analysis (Northey e.a.)',
        uitgever: 'British Journal of Sports Medicine',
        jaar: '2018',
        url: 'https://doi.org/10.1136/bjsports-2016-096587',
      },
    ],
  },
];

// Concepten tonen we alleen tijdens het bouwen, nooit op de live site.
const TOON_CONCEPTEN = process.env.NODE_ENV !== 'production';

export function zichtbareArtikelen(): Artikel[] {
  return ARTIKELEN.filter((a) => !a.concept || TOON_CONCEPTEN);
}

export function vindArtikel(slug: string): Artikel | undefined {
  return zichtbareArtikelen().find((a) => a.slug === slug);
}

export function artikelPad(artikel: Artikel): string {
  return artikel.pad ?? `/artikelen/${artikel.slug}`;
}

// De zichtbare artikelen per categorie, in de volgorde van CATEGORIEEN.
// Lege categorieën vallen weg. Artikelen zonder categorie komen onder "Overig".
export function artikelenPerCategorie(): { categorie: string; artikelen: Artikel[] }[] {
  const zichtbaar = zichtbareArtikelen();
  const groepen: { categorie: string; artikelen: Artikel[] }[] = CATEGORIEEN.map((categorie) => ({
    categorie,
    artikelen: zichtbaar.filter((a) => a.categorie === categorie),
  }));
  const overig = zichtbaar.filter((a) => !a.categorie);
  if (overig.length > 0) groepen.push({ categorie: 'Overig', artikelen: overig });
  return groepen.filter((g) => g.artikelen.length > 0);
}
