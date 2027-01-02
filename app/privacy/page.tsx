import JuridischePagina, { Inhoudsopgave, alinea, kop2, kop3, lijst, lijstItem } from '@/app/components/JuridischePagina';
import { ONDERNEMING } from '@/lib/juridisch';
import { MAX_VOORSTELLEN } from '@/lib/trainer-aanvragen';

// Herschreven op 31 dec 2026 voor de open site ("klein beginnen"): bezoekers hebben geen
// account meer. De tekst is een CONCEPT voor de jurist. Bewaartermijn van een aanvraag: twaalf
// maanden na afronding (besluit Dirk, 31 dec 2026). Open keuzes van Dirk:
// - of de oude accounts uit de proefperiode blijven of weggaan (hoofdstuk 7);
// - het gebruik van AI bij het zoeken van trainers (hoofdstuk 5) is nog niet gebouwd.
const VERSIE = '31 december 2026';

export const metadata = {
  title: 'Privacyverklaring — Blijf Sterk',
  description: 'Welke gegevens Blijf Sterk verzamelt, waarom, en wat jouw rechten zijn.',
};

const HOOFDSTUKKEN = [
  { id: 'wie', titel: 'Wie is verantwoordelijk' },
  { id: 'bezoekers', titel: 'Als je de site bezoekt' },
  { id: 'aanvraag', titel: 'Als je een trainer aanvraagt' },
  { id: 'hulp', titel: 'Als je de hulppagina of de winkel gebruikt' },
  { id: 'ai', titel: 'Kunstmatige intelligentie' },
  { id: 'partners', titel: 'Gegevens van trainers en andere partners' },
  { id: 'proef', titel: 'Accounts uit de proefperiode' },
  { id: 'delen', titel: 'Met wie we gegevens delen' },
  { id: 'bewaren', titel: 'Hoe lang we gegevens bewaren' },
  { id: 'beveiliging', titel: 'Beveiliging' },
  { id: 'cookies', titel: 'Cookies en opslag op je apparaat' },
  { id: 'rechten', titel: 'Jouw rechten' },
  { id: 'wijzigingen', titel: 'Wijzigingen en contact' },
];

export default function PrivacyPagina() {
  const bedrijfsregels = [
    ONDERNEMING.rechtsvorm ? `${ONDERNEMING.naam} (${ONDERNEMING.rechtsvorm})` : ONDERNEMING.naam,
    ONDERNEMING.kvk ? `KvK-nummer ${ONDERNEMING.kvk}` : '',
    ONDERNEMING.adres,
    `E-mail: ${ONDERNEMING.email}`,
  ].filter(Boolean);

  return (
    <JuridischePagina
      label="Privacyverklaring"
      titel="Zo gaan we met je gegevens om"
      intro="Je kunt Blijf Sterk gebruiken zonder account. We vragen alleen iets van je als je een trainer aanvraagt of hulp vraagt. Hier lees je welke gegevens we dan bewaren, waarom, en wat je zelf kunt bepalen."
      versie={VERSIE}
    >
      <Inhoudsopgave items={HOOFDSTUKKEN} />

      <h2 id="wie" style={kop2}>1. Wie is verantwoordelijk</h2>
      <p style={alinea}>Verantwoordelijk voor je gegevens is:</p>
      <ul style={lijst}>
        {bedrijfsregels.map((r) => <li key={r} style={lijstItem}>{r}</li>)}
      </ul>
      <p style={alinea}>We houden ons aan de Algemene verordening gegevensbescherming (AVG). Vragen over je gegevens? Mail naar {ONDERNEMING.email}.</p>

      <h2 id="bezoekers" style={kop2}>2. Als je de site bezoekt</h2>
      <p style={alinea}>De oefeningen, de video&rsquo;s en de artikelen bekijk je zonder account. Daarvoor vragen we niets van je. We houden niet bij welke oefeningen je bekijkt of doet.</p>
      <p style={alinea}>Onze hosting verwerkt wel technische gegevens, zoals je IP-adres, om de pagina&rsquo;s te kunnen tonen en de site te beschermen tegen misbruik.</p>

      <h2 id="aanvraag" style={kop2}>3. Als je een trainer aanvraagt</h2>
      <h3 style={kop3}>3.1 Wat we van je vragen</h3>
      <ul style={lijst}>
        <li style={lijstItem}>Je naam en je e-mailadres.</li>
        <li style={lijstItem}>Je telefoonnummer, als je dat wilt invullen.</li>
        <li style={lijstItem}>Je woonplaats.</li>
        <li style={lijstItem}>Of je alleen wilt trainen of in een kleine groep.</li>
        <li style={lijstItem}>Wat je graag wilt bereiken, als je dat wilt vertellen.</li>
      </ul>
      <p style={alinea}>Bij je aanvraag bewaren we ook een versleutelde afkorting van je IP-adres. Daarmee houden we robots tegen die het formulier misbruiken. Je IP-adres zelf bewaren we niet.</p>
      <p style={alinea}>Vertel in je aanvraag liever niets over je gezondheid. Dat bespreek je beter met de trainer zelf. Schrijf je er toch iets over, dan gebruiken we dat alleen om een passende trainer te zoeken.</p>

      <h3 style={kop3}>3.2 Wat we ermee doen</h3>
      <ul style={lijst}>
        <li style={lijstItem}>We zoeken trainers bij jou in de buurt en sturen je hooguit {MAX_VOORSTELLEN} voorstellen.</li>
        <li style={lijstItem}>We sturen je een bevestiging per e-mail, en daarna een bericht bij elke stap.</li>
        <li style={lijstItem}>Na ongeveer twee weken vragen we of jij en de trainer samen verder gaan.</li>
      </ul>
      <p style={alinea}>Dit doen we omdat jij erom vraagt. Bij het versturen geef je daar toestemming voor. Die kun je altijd intrekken; mail dan naar {ONDERNEMING.email}.</p>

      <h3 style={kop3}>3.3 Wat een trainer van je ziet</h3>
      <p style={alinea}>Een trainer die wij voorstellen ziet eerst alleen je woonplaats en of je alleen of in een groep wilt trainen. Kies jij die trainer, dan ziet hij of zij ook wat je wilt bereiken. Je naam, e-mailadres en telefoonnummer krijgt alleen de trainer die jij kiest, en pas nadat die trainer de kennismaking heeft aangenomen en zijn bijdrage aan Blijf Sterk heeft betaald.</p>
      <p style={alinea}>Wat je daarna met de trainer bespreekt, bepaal je zelf. Voor wat de trainer met jouw gegevens doet, is de trainer zelf verantwoordelijk.</p>

      <h2 id="hulp" style={kop2}>4. Als je de hulppagina of de winkel gebruikt</h2>
      <ul style={lijst}>
        <li style={lijstItem}><strong>Hulppagina:</strong> we bewaren je berichten, het e-mailadres dat je daar invult, de pagina waar je vandaan kwam, je apparaat en browser, en een versleutelde afkorting van je IP-adres om misbruik te voorkomen. Zo kunnen we je helpen en fouten nalopen.</li>
        <li style={lijstItem}><strong>Winkel:</strong> vul je het formulier in omdat je interesse hebt in een product, dan bewaren we wat je daar invult om je te kunnen antwoorden.</li>
      </ul>

      <h2 id="ai" style={kop2}>5. Kunstmatige intelligentie</h2>
      <p style={alinea}>De digitale hulp op de hulppagina is een computerprogramma van het bedrijf Anthropic. Wat je daar typt, sturen we met de eerdere berichten van dat gesprek naar Anthropic om te kunnen antwoorden. Wij kunnen het gesprek lezen. Typ daar daarom nooit een wachtwoord.</p>
      <p style={alinea}>Ook bij het zoeken van een trainer kunnen we zo&rsquo;n programma gebruiken: om je aanvraag samen te vatten, om passende trainers uit onze eigen lijst te zoeken en om een bericht aan jou op te stellen. Het programma kiest alleen uit trainers die wij zelf hebben gecontroleerd. Een mens bij Blijf Sterk beslist welke trainers we aan je voorstellen.</p>
      <p style={alinea}>Anthropic is gevestigd in de Verenigde Staten; de doorgifte is gedekt door de standaardbepalingen van de Europese Commissie. Volgens de voorwaarden van Anthropic worden deze gegevens niet gebruikt om hun modellen te trainen.</p>
      <p style={alinea}>Wil je dat liever niet? Mail ons dan in plaats van de hulppagina te gebruiken, en zet het in je aanvraag of in een mail aan {ONDERNEMING.email}.</p>

      <h2 id="partners" style={kop2}>6. Gegevens van trainers en andere partners</h2>
      <h3 style={kop3}>6.1 Als je je aanmeldt</h3>
      <ul style={lijst}>
        <li style={lijstItem}>Je naam, e-mailadres, telefoonnummer, plaats en website. Je maakt een account aan met een wachtwoord; dat slaan we versleuteld op en kunnen wij niet lezen.</li>
        <li style={lijstItem}>Je KvK-nummer en, afhankelijk van je beroep, je registratienummer (bijvoorbeeld je BIG-nummer, of je nummer bij NL Actief, EREPS of een beroepsvereniging).</li>
        <li style={lijstItem}>Je antwoorden op de vragen over ervaring, diploma&rsquo;s, aanpak en verzekering.</li>
        <li style={lijstItem}>De documenten die je uploadt of nastuurt: Verklaring Omtrent het Gedrag, polisblad van je verzekering, EHBO- of BHV-certificaat (niet voor voedingsdeskundigen) en eventueel je diploma. Deze staan in een afgeschermde opslag die alleen de beheerder van Blijf Sterk kan inzien.</li>
        <li style={lijstItem}>De korte introductie en de prijs die je zelf in je dashboard invult. Die laten we zien aan klanten aan wie we je voorstellen.</li>
        <li style={lijstItem}>Je partnernummer, de klanten aan wie je bent voorgesteld, je betalingen aan Blijf Sterk en de facturen daarvan. Je bankgegevens zien wij niet; die verwerkt onze betaaldienst Mollie.</li>
      </ul>
      <h3 style={kop3}>6.2 Trainers die wij uitnodigen</h3>
      <p style={alinea}>Om partners te vinden, verzamelen we zakelijke contactgegevens van trainers en sportscholen uit openbare bronnen, zoals Google Maps en de eigen website van het bedrijf: bedrijfsnaam, adres, telefoonnummer, website, een algemeen e-mailadres en de publieke beoordelingsscore. We gebruiken die gegevens alleen om een uitnodiging te sturen. Dit doen we op grond van ons gerechtvaardigd belang om het platform op te bouwen. Wil je niet benaderd worden? Eén e-mail is genoeg; we verwijderen je gegevens dan uit de lijst.</p>

      <h2 id="proef" style={kop2}>7. Accounts uit de proefperiode</h2>
      <p style={alinea}>Eerder kon je bij Blijf Sterk een account aanmaken, een kennismaking invullen (met vragen over je gezondheid), je oefeningen bijhouden en met een virtuele coach praten. Dat bieden we nu niet meer aan nieuwe bezoekers.</p>
      <p style={alinea}>Heb je uit die tijd nog een account? Dan bewaren we je gegevens tot je ze laat verwijderen. De antwoorden op de gezondheidsvragen zijn bijzondere persoonsgegevens; die hebben we alleen met jouw uitdrukkelijke toestemming opgeslagen. Mail naar {ONDERNEMING.email} en we verwijderen je account en alles wat erbij hoort binnen dertig dagen.</p>

      <h2 id="delen" style={kop2}>8. Met wie we gegevens delen</h2>
      <p style={alinea}>We werken met een paar dienstverleners die gegevens voor ons verwerken. Met elk van hen hebben we afspraken over beveiliging en geheimhouding.</p>
      <ul style={lijst}>
        <li style={lijstItem}><strong>Supabase</strong> &mdash; onze database, het inlogsysteem voor trainers en de documentopslag. De gegevens staan op servers in Ierland (Europese Unie).</li>
        <li style={lijstItem}><strong>Vercel</strong> &mdash; de hosting van de website.</li>
        <li style={lijstItem}><strong>Anthropic</strong> &mdash; de kunstmatige intelligentie, zie hoofdstuk 5.</li>
        <li style={lijstItem}><strong>Resend</strong> &mdash; de dienst waarmee we e-mail versturen en ontvangen.</li>
        <li style={lijstItem}><strong>Mollie</strong> &mdash; de betaaldienst voor betalingen van trainers (Nederland).</li>
        <li style={lijstItem}><strong>De trainer die jij kiest</strong> &mdash; zie hoofdstuk 3.3.</li>
      </ul>
      <p style={alinea}>We verkopen je gegevens nooit en gebruiken ze niet voor reclame van anderen. Verder geven we gegevens alleen door als de wet ons daartoe verplicht.</p>

      <h2 id="bewaren" style={kop2}>9. Hoe lang we gegevens bewaren</h2>
      <ul style={lijst}>
        <li style={lijstItem}><strong>Je aanvraag voor een trainer:</strong> tot twaalf maanden nadat de aanvraag is afgerond. Daarna verwijderen we hem. Wil je dat eerder, dan is één e-mail genoeg.</li>
        <li style={lijstItem}><strong>Gesprekken op de hulppagina:</strong> uiterlijk twaalf maanden nadat ze zijn afgehandeld.</li>
        <li style={lijstItem}><strong>Het account van een trainer:</strong> zolang het account bestaat. Zeg je op, dan verwijderen we je gegevens binnen dertig dagen.</li>
        <li style={lijstItem}><strong>Documenten van trainers:</strong> zolang de samenwerking loopt, en daarna nog een jaar in verband met eventuele klachten.</li>
        <li style={lijstItem}><strong>Betalingen en facturen:</strong> zeven jaar, omdat de belastingdienst dat verplicht.</li>
        <li style={lijstItem}><strong>Contactgegevens van uitgenodigde trainers:</strong> tot je aangeeft niet benaderd te willen worden, of tot we de lijst niet meer nodig hebben.</li>
      </ul>

      <h2 id="beveiliging" style={kop2}>10. Beveiliging</h2>
      <ul style={lijst}>
        <li style={lijstItem}>Alle verbindingen zijn versleuteld (https).</li>
        <li style={lijstItem}>Aanvragen kan alleen de beheerder van Blijf Sterk lezen. Een trainer ziet alleen de klanten aan wie hij of zij is voorgesteld, en je contactgegevens pas na de stappen uit hoofdstuk 3.3.</li>
        <li style={lijstItem}>Wachtwoorden worden versleuteld opgeslagen en zijn voor niemand leesbaar. Documenten van trainers staan in een afgeschermde opslag.</li>
        <li style={lijstItem}>Beheersleutels staan alleen op de server, nooit op je apparaat.</li>
      </ul>
      <p style={alinea}>Ontdek je toch een zwakke plek? Laat het ons weten via {ONDERNEMING.email}, dan lossen we het snel op.</p>

      <h2 id="cookies" style={kop2}>11. Cookies en opslag op je apparaat</h2>
      <p style={alinea}>We gebruiken geen cookies voor reclame en geen volgsystemen van anderen. Op je apparaat slaan we alleen op wat nodig is om de site te laten werken: je voorkeur voor grote letters, een lopend gesprek op de hulppagina, en voor trainers dat ze zijn ingelogd. Daarom zie je bij ons geen cookiebanner.</p>

      <h2 id="rechten" style={kop2}>12. Jouw rechten</h2>
      <p style={alinea}>Je mag altijd:</p>
      <ul style={lijst}>
        <li style={lijstItem}><strong>Inzien</strong> welke gegevens we van je hebben.</li>
        <li style={lijstItem}><strong>Aanpassen</strong> wat niet klopt.</li>
        <li style={lijstItem}><strong>Verwijderen:</strong> je aanvraag, je account en je gegevens laten wissen.</li>
        <li style={lijstItem}><strong>Toestemming intrekken.</strong> Dat heeft geen gevolgen voor wat daarvoor is gebeurd.</li>
        <li style={lijstItem}><strong>Bezwaar maken</strong> tegen een verwerking op grond van ons gerechtvaardigd belang.</li>
        <li style={lijstItem}><strong>Je gegevens meenemen</strong> in een leesbaar bestand.</li>
      </ul>
      <p style={alinea}>Stuur een e-mail naar {ONDERNEMING.email}. We reageren binnen een maand. Om zeker te weten dat jij het bent, kunnen we je vragen om te mailen vanaf het e-mailadres dat je bij ons hebt opgegeven. Ben je niet tevreden over hoe we met je gegevens omgaan? Dan kun je een klacht indienen bij de Autoriteit Persoonsgegevens.</p>

      <h2 id="wijzigingen" style={kop2}>13. Wijzigingen en contact</h2>
      <p style={alinea}>We kunnen deze verklaring aanpassen, bijvoorbeeld als we een nieuwe functie toevoegen. De datum bovenaan laat zien wanneer dat voor het laatst is gebeurd. Bij een belangrijke wijziging laten we het je weten op de site of per e-mail.</p>
      <p style={alinea}>Blijf Sterk is bedoeld voor volwassenen. We verzamelen bewust geen gegevens van kinderen onder de 16.</p>
      <p style={alinea}>Vragen? Mail naar {ONDERNEMING.email}.</p>
    </JuridischePagina>
  );
}
