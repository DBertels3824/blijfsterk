import Link from "next/link";
import type { CSSProperties } from "react";
import SponsorBanner from "./components/SponsorBanner";
import IngelogdDoorsturen from "./components/IngelogdDoorsturen";

// De startpagina van de open site: voor de bezoeker zonder account.
// Doel: nieuwsgierig maken en zin geven om met een trainer te gaan trainen.
// Eén hoofdknop: een trainer zoeken. Thuis beginnen is de tweede, kleinere keuze.
// Geen knop naar inloggen of de intake.

const btnPrimary: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  fontWeight: 700,
  fontSize: 17,
  borderRadius: 999,
  minHeight: 56,
  padding: "0 34px",
  background: "linear-gradient(135deg,#FFBE0A,#FF8601)",
  color: "#3A1E00",
  textDecoration: "none",
  boxShadow: "0 6px 18px rgba(232,93,0,0.28)",
};

const card: CSSProperties = {
  background: "#FFFFFF",
  border: "1px solid #F3E4C8",
  borderRadius: 24,
  padding: "28px 24px",
  display: "flex",
  flexDirection: "column",
};

const kaartLink: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  minHeight: 44,
  marginTop: "auto",
  paddingTop: 10,
  fontWeight: 700,
  fontSize: 16,
  color: "#B34500",
  textDecoration: "none",
};

const kaartTekst: CSSProperties = {
  color: "#4A3624",
  fontSize: 16,
  lineHeight: 1.65,
  margin: "10px 0 0",
};

// Waar je sterk voor wilt zijn. Bewust zonder medische beloftes:
// we zeggen "stevig staan", niet "minder vallen".
const HERO_PUNTEN = [
  { kop: "Stevig op je benen", tekst: "Zeker lopen. Ook op een natte stoep, een losse tegel of een donkere trap." },
  { kop: "Zelf de boodschappen", tekst: "Twee volle tassen dragen en de trap op, zonder halverwege te stoppen." },
  { kop: "Makkelijk opstaan", tekst: "Uit een lage stoel, uit bed, uit de auto. Zonder je ergens aan op te trekken." },
  { kop: "Klussen in huis en tuin", tekst: "Het trapje op, de heg knippen, een zak potgrond tillen. Gewoon zelf." },
  { kop: "De kleinkinderen bijhouden", tekst: "Optillen, op de grond spelen. En daarna zelf weer makkelijk opstaan." },
  { kop: "Eropuit blijven gaan", tekst: "Wandelen, fietsen, op reis. En er de dag erna weer zin in hebben." },
];

export default function Home() {
  return (
    <div>
      <IngelogdDoorsturen />

      {/* HERO */}
      <section style={{ maxWidth: 1140, margin: "0 auto", padding: "48px 24px 56px" }}>
        <div style={{ margin: "0 auto 32px", textAlign: "center" }}>
          <p style={{ margin: 0, fontWeight: 700, fontSize: 16, color: "#B34500" }}>Voor iedereen van 55 jaar en ouder</p>
          <h1 style={{ fontSize: "clamp(34px, 6vw, 60px)", lineHeight: 1.05, margin: "10px 0 0", fontWeight: 800, letterSpacing: "-0.015em" }}>
            Blijf de baas over je eigen dag.
            <span className="bs-kop-merk" style={{ display: "block", color: "#2B1B0E", fontSize: "1.22em", lineHeight: 1.15, marginTop: "0.28em" }}>
              {/* Het hart uit het logo: tilt zichzelf op en klopt daarna rustig. Alleen versiering. */}
              <span className="bs-hart" aria-hidden="true" />
              Blijf <span className="bs-streep">Sterk.</span>
            </span>
          </h1>
          <p style={{ fontSize: "clamp(18px, 2.1vw, 21px)", color: "#4A3624", margin: "32px auto 0", maxWidth: 900, lineHeight: 1.55 }}>
            Sterke spieren heb je elke dag nodig. Voor de trap, de boodschappen, de tuin en een stevige stap op
            een gladde stoep. Het mooie: sterker worden kan op elke leeftijd. En met een trainer naast je houd
            je het ook vol.
          </p>

          {/* Breed scherm: eerst de zes blokjes, dan de knoppen. Op de telefoon staan de knoppen
              bovenaan, anders moet je er te ver voor naar beneden (zie .bs-hero-volgorde). */}
          <div className="bs-hero-volgorde">
            <div className="bs-hero-knoppen">
            <div style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center" }}>
              <Link href="/trainer-zoeken" style={{ ...btnPrimary, minHeight: 62, fontSize: 19, padding: "10px 34px" }}>
                Vind een trainer bij jou in de buurt
              </Link>
              <Link
                href="/oefeningen"
                style={{ ...btnPrimary, minHeight: 62, fontSize: 19, padding: "10px 34px", background: "#FFFFFF", color: "#B34500", border: "2px solid #FF8601", boxShadow: "none" }}
              >
                Bekijk de 12 oefeningen voor thuis
              </Link>
            </div>
            <p style={{ margin: "14px 0 0", fontSize: 16, color: "#6F5A48" }}>
              Trainen met een trainer, alleen of in een groepje. Of thuis beginnen met het weekschema. Allebei zonder account.
            </p>
            </div>
            <ul className="bs-hero-punten" style={{ listStyle: "none", padding: 0, margin: 0, textAlign: "left" }}>
              {HERO_PUNTEN.map((p) => (
                <li key={p.kop} style={{ background: "#FFFFFF", border: "1px solid #F3E4C8", borderRadius: 20, padding: "18px 18px 20px" }}>
                  <strong style={{ display: "block", fontSize: 18, lineHeight: 1.25, color: "#B34500" }}>{p.kop}</strong>
                  <span style={{ display: "block", marginTop: 6, fontSize: 16, lineHeight: 1.5, color: "#4A3624" }}>{p.tekst}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div style={{ position: "relative" }}>
          <img
            src="/hero-photo.jpg"
            alt="Fitte 55-plussers tijdens krachttraining in het park"
            style={{
              width: "100%",
              height: "auto",
              borderRadius: 28,
              display: "block",
              border: "1px solid #F3E4C8",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 20,
              bottom: 20,
              background: "#FFFFFF",
              border: "1px solid #F3E4C8",
              borderRadius: 18,
              padding: "12px 18px",
              boxShadow: "0 10px 28px rgba(43,27,14,0.14)",
              fontWeight: 700,
              fontSize: 15,
              maxWidth: 220,
            }}
          >
            Samen houd je het vol
          </div>
        </div>
      </section>

      {/* WAAROM MET EEN TRAINER */}
      <section style={{ maxWidth: 1140, margin: "0 auto", padding: "0 24px 56px" }}>
        <h2 style={{ fontSize: "clamp(24px, 3.4vw, 32px)", margin: 0, textAlign: "center" }}>
          Alleen beginnen is moeilijk. Samen lukt het wel.
        </h2>
        <p style={{ fontSize: 17, color: "#4A3624", margin: "12px auto 28px", maxWidth: 600, lineHeight: 1.6, textAlign: "center" }}>
          De meeste mensen weten best dat bewegen goed is. Het lastige is beginnen, en blijven komen.
          Daar is een trainer voor.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
          <div style={card}>
            <h3 style={{ fontSize: 21, margin: 0 }}>Iemand kijkt mee</h3>
            <p style={kaartTekst}>
              Doe ik het wel goed? Een trainer ziet het meteen en past de oefening aan jou aan. Jouw tempo,
              jouw lichaam.
            </p>
          </div>
          <div style={card}>
            <h3 style={{ fontSize: 21, margin: 0 }}>Je blijft komen</h3>
            <p style={kaartTekst}>
              Een afspraak sla je minder snel over dan een goed voornemen. Zeker als er iemand op je wacht.
            </p>
          </div>
          <div style={card}>
            <h3 style={{ fontSize: 21, margin: 0 }}>Alleen of met een groepje</h3>
            <p style={kaartTekst}>
              Liever één op één, of juist samen met een paar leeftijdgenoten? Jij zegt het. Gezellig mag ook.
            </p>
          </div>
        </div>
      </section>

      {/* ZO WERKT HET */}
      <section style={{ background: "#FFFFFF", borderTop: "1px solid #F3E4C8", borderBottom: "1px solid #F3E4C8", padding: "52px 24px" }}>
        <div style={{ maxWidth: 820, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(24px, 3.4vw, 32px)", margin: 0 }}>Wij zoeken de trainer. Jij kiest.</h2>
          <ol style={{ listStyle: "none", padding: 0, margin: "24px auto 0", maxWidth: 560, textAlign: "left", display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              "Je vertelt waar je woont en wat je wilt.",
              "Wij zoeken trainers bij jou in de buurt. Elke trainer laat ons eerst een VOG, een verzekering en een diploma zien.",
              "Je krijgt hooguit drie trainers te zien. Jij kiest met wie je kennismaakt.",
            ].map((tekst, i) => (
              <li key={tekst} style={{ display: "flex", gap: 14, alignItems: "center", fontSize: 17.5, lineHeight: 1.5, color: "#2B1B0E" }}>
                <span
                  aria-hidden="true"
                  style={{
                    flexShrink: 0,
                    width: 44,
                    height: 44,
                    borderRadius: 999,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "linear-gradient(135deg,#FFBE0A,#FF8601)",
                    color: "#3A1E00",
                    fontWeight: 800,
                    fontSize: 19,
                  }}
                >
                  {i + 1}
                </span>
                {tekst}
              </li>
            ))}
          </ol>
          <p style={{ margin: "22px 0 0", fontSize: 16.5, color: "#6F5A48" }}>Aanvragen kost je niets en je zit nergens aan vast.</p>
          <p style={{ margin: "8px 0 0" }}>
            <Link href="/trainer-zoeken" style={kaartLink}>Lees hoe het werkt en vraag een trainer aan →</Link>
          </p>
          <p style={{ margin: 0 }}>
            <Link href="/trainer-zoeken#veilig" style={kaartLink}>Zo controleren wij een trainer →</Link>
          </p>
        </div>
      </section>

      {/* THUIS BEGINNEN */}
      <section style={{ maxWidth: 1140, margin: "0 auto", padding: "56px 24px 64px" }}>
        <h2 style={{ fontSize: "clamp(24px, 3.4vw, 32px)", margin: "0 0 24px", textAlign: "center" }}>Vandaag al beginnen? Dat kan thuis.</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
          <div style={card}>
            <h3 style={{ fontSize: 21, margin: 0 }}>Twaalf oefeningen</h3>
            <p style={kaartTekst}>
              Rustig en stap voor stap uitgelegd, met video. Met een weerstandsband, een matje of een flesje water.
            </p>
            <Link href="/oefeningen" style={kaartLink}>Bekijk de oefeningen →</Link>
          </div>
          <div style={card}>
            <h3 style={{ fontSize: 21, margin: 0 }}>Een weekschema</h3>
            <p style={kaartTekst}>Drie dagen in de week. Het schema laat zien welke oefeningen je op welke dag doet.</p>
            <Link href="/oefeningen/schema" style={kaartLink}>Bekijk het weekschema →</Link>
          </div>
          <div style={card}>
            <h3 style={{ fontSize: 21, margin: 0 }}>Waarom sterk blijven?</h3>
            <p style={kaartTekst}>
              Wie sterk blijft, kan langer zelf blijven doen wat hij of zij graag doet. Lees wat krachttraining
              daarbij doet.
            </p>
            <Link href="/waarom-krachttraining" style={kaartLink}>Lees het artikel →</Link>
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section style={{ background: "linear-gradient(120deg,#FFBE0A,#FF8601)", padding: "56px 24px" }}>
        <div style={{ maxWidth: 1140, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: 28, color: "#3A1E00", margin: 0 }}>Benieuwd wie er bij jou in de buurt traint?</h2>
          <p style={{ marginTop: 10, fontSize: 17, color: "#4A2C00" }}>Zeg waar je woont. Wij gaan voor je op zoek.</p>
          <Link href="/trainer-zoeken" style={{ ...btnPrimary, marginTop: 22, background: "#2B1B0E", color: "#FFFFFF", boxShadow: "none" }}>
            Zoek een trainer
          </Link>
        </div>
      </section>

      <SponsorBanner />
    </div>
  );
}
