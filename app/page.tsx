import Link from "next/link";
import type { CSSProperties } from "react";
import SponsorBanner from "./components/SponsorBanner";
import IngelogdDoorsturen from "./components/IngelogdDoorsturen";

// De startpagina van de open site: voor de bezoeker zonder account.
// Drie dingen: waarom sterk blijven, thuis trainen, en verder met een trainer.
// Eén hoofdknop: naar de oefeningen. Geen knop naar inloggen of de intake.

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

export default function Home() {
  return (
    <div>
      <IngelogdDoorsturen />

      {/* HERO */}
      <section style={{ maxWidth: 1140, margin: "0 auto", padding: "48px 24px 56px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto 36px", textAlign: "center" }}>
          <h1 style={{ fontSize: "clamp(30px, 5vw, 48px)", lineHeight: 1.1, margin: 0, fontWeight: 800, letterSpacing: "-0.01em" }}>
            Sterk blijven begint vandaag.
          </h1>
          <p style={{ fontSize: 18, color: "#4A3624", margin: "20px auto 0", maxWidth: 540, lineHeight: 1.6 }}>
            Voor iedereen van 55 jaar en ouder. Rustige oefeningen voor thuis, een weekschema en artikelen.
            Gratis, en je hebt geen account nodig.
          </p>
          <div style={{ marginTop: 28 }}>
            <Link href="/oefeningen" style={btnPrimary}>Bekijk de oefeningen</Link>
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
            In beweging, op elke leeftijd
          </div>
        </div>
      </section>

      {/* DRIE BLOKKEN */}
      <section style={{ maxWidth: 1140, margin: "0 auto", padding: "0 24px 64px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
          <div style={card}>
            <h2 style={{ fontSize: 22, margin: 0 }}>Waarom sterk blijven?</h2>
            <p style={kaartTekst}>
              Wie sterk blijft, kan langer zelf blijven doen wat hij of zij graag doet. De trap op, boodschappen
              dragen, de kleinkinderen optillen.
            </p>
            <Link href="/waarom-krachttraining" style={kaartLink}>Lees waarom krachttraining helpt →</Link>
          </div>

          <div style={card}>
            <h2 style={{ fontSize: 22, margin: 0 }}>Thuis trainen</h2>
            <p style={kaartTekst}>
              Twaalf rustige oefeningen, stap voor stap uitgelegd. Met een weerstandsband, een matje of een flesje
              water. Het weekschema laat zien hoe je ze over de week verdeelt.
            </p>
            <Link href="/oefeningen/schema" style={kaartLink}>Bekijk het weekschema →</Link>
          </div>

          <div style={card}>
            <h2 style={{ fontSize: 22, margin: 0 }}>Verder met een trainer</h2>
            <p style={kaartTekst}>
              Thuis oefenen is een goed begin. Met een trainer kom je verder: alleen, of samen in een kleine groep.
              Iemand kijkt mee en houdt je bij de les.
            </p>
            <p style={{ ...kaartTekst, color: "#6F5A48", fontSize: 15.5 }}>
              Komt binnenkort: een trainer bij jou in de buurt aanvragen.
            </p>
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section style={{ background: "linear-gradient(120deg,#FFBE0A,#FF8601)", padding: "56px 24px" }}>
        <div style={{ maxWidth: 1140, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: 28, color: "#3A1E00", margin: 0 }}>Klaar om te beginnen?</h2>
          <p style={{ marginTop: 10, fontSize: 17, color: "#4A2C00" }}>Kies een oefening en probeer het vandaag. Het kost niets.</p>
          <Link href="/oefeningen" style={{ ...btnPrimary, marginTop: 22, background: "#2B1B0E", color: "#FFFFFF", boxShadow: "none" }}>
            Naar de oefeningen
          </Link>
        </div>
      </section>

      <SponsorBanner />
    </div>
  );
}
