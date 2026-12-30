import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import HeaderNav from "./components/HeaderNav";
import ServiceWorkerRegistratie from "./components/ServiceWorkerRegistratie";
import CoachWidget from "./components/CoachWidget";
import TekstgrootteWrapper from "./components/TekstgrootteWrapper";
import PaginaAchtergrond from "./components/PaginaAchtergrond";
import { COACH_ZICHTBAAR } from "@/lib/site-stand";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Blijf Sterk",
  description: "Sterk blijven na je 55e: rustige oefeningen voor thuis, een weekschema en artikelen. Gratis en zonder account.",
  manifest: "/manifest.json",
  icons: {
    icon: "/icons/favicon-32.png",
    apple: "/icons/apple-touch-icon.png",
  },
  appleWebApp: {
    capable: true,
    title: "Blijf Sterk",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  themeColor: "#FF8601",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="nl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ServiceWorkerRegistratie />
        <TekstgrootteWrapper>
        <header style={{ background: "#FFFFFF", position: "relative" }}>
          <div
            style={{
              padding: "14px 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <Link href="/" style={{ display: "flex", alignItems: "center" }}>
              <img src="/logo.png" alt="Blijf Sterk" style={{ height: 40, width: "auto" }} />
            </Link>
            <HeaderNav />
          </div>
          <div style={{ height: 4, background: "linear-gradient(90deg, #FFBE0A, #FF8601)" }}></div>
        </header>

        <PaginaAchtergrond>{children}</PaginaAchtergrond>

        <footer style={{ borderTop: "1px solid #F3E4C8", background: "#FFFFFF", padding: "48px 24px 32px" }}>
          <div style={{ maxWidth: 1140, margin: "0 auto" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: 32,
                paddingBottom: 28,
              }}
            >
              <div>
                <img src="/logo.png" alt="Blijf Sterk" style={{ height: 28, width: "auto" }} />
                <p style={{ color: "#6F5A48", fontSize: 15, marginTop: 12, maxWidth: 260 }}>
                  Sterk, beweeglijk en zelfstandig blijven — op elke leeftijd.
                </p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 16 }}>
                <span style={{ fontWeight: 700, color: "#2B1B0E", marginBottom: 2 }}>Blijf Sterk</span>
                <Link href="/trainer-zoeken" style={{ color: "#2B1B0E" }}>Zoek een trainer</Link>
                <Link href="/oefeningen" style={{ color: "#2B1B0E" }}>Thuis trainen</Link>
                <Link href="/oefeningen/schema" style={{ color: "#2B1B0E" }}>Weekschema</Link>
                <Link href="/artikelen" style={{ color: "#2B1B0E" }}>Artikelen</Link>
                <Link href="/winkel" style={{ color: "#2B1B0E" }}>Winkel</Link>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 16 }}>
                <span style={{ fontWeight: 700, color: "#2B1B0E", marginBottom: 2 }}>Voor trainers</span>
                <Link href="/word-partner" style={{ color: "#2B1B0E" }}>Voor trainers</Link>
                <Link href="/login" style={{ color: "#2B1B0E" }}>Inloggen voor trainers</Link>
                <Link href="/voorwaarden/trainers" style={{ color: "#2B1B0E" }}>Voorwaarden trainers</Link>
                <Link href="/voorwaarden/sportscholen" style={{ color: "#2B1B0E" }}>Voorwaarden sportscholen</Link>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 16 }}>
                <span style={{ fontWeight: 700, color: "#2B1B0E", marginBottom: 2 }}>Hulp en contact</span>
                <Link href="/hulp" style={{ color: "#2B1B0E" }}>Hulp nodig? Chat met ons</Link>
                <span style={{ color: "#2B1B0E" }}>info@blijfsterk.nl</span>
                <Link href="/voorwaarden/gebruikers" style={{ color: "#2B1B0E" }}>Voorwaarden</Link>
                <Link href="/privacy" style={{ color: "#2B1B0E" }}>Privacyverklaring</Link>
              </div>
            </div>
            <div style={{ borderTop: "1px solid #F3E4C8", paddingTop: 24, fontSize: 15, color: "#6F5A48", lineHeight: 1.6 }}>
              <p style={{ margin: 0, maxWidth: 820 }}>
                Blijf Sterk geeft algemene adviezen over training en voeding en vervangt geen medisch advies.
                Raadpleeg bij twijfel, blessures of gezondheidsklachten altijd eerst je huisarts of behandelend
                specialist voordat je begint met een nieuw trainings- of voedingsprogramma.
              </p>
              <p style={{ margin: "12px 0 0" }}>&copy; 2026 Blijf Sterk. Alle rechten voorbehouden.</p>
            </div>
          </div>
        </footer>

        {/* De virtuele coach is verborgen op de open site (zie lib/site-stand.ts). */}
        {COACH_ZICHTBAAR && <CoachWidget />}
        </TekstgrootteWrapper>
      </body>
    </html>
  );
}
