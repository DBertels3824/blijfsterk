import type { Metadata } from "next";
import Link from "next/link";
import { artikelPad, artikelenPerCategorie } from "@/lib/artikelen";

export const metadata: Metadata = {
  title: "Artikelen | Blijf Sterk",
  description: "Artikelen van Blijf Sterk over sterk blijven na je 55e.",
};

// Maakt van een categorienaam een anker voor in de link, bv. "Botten en balans" → "botten-en-balans".
function anker(categorie: string): string {
  return categorie.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

// De lijst met artikelen, per categorie. De artikelen zelf staan in lib/artikelen.ts.
export default function ArtikelenPagina() {
  const groepen = artikelenPerCategorie();

  return (
    <div style={{ maxWidth: 1080, margin: "0 auto", padding: "24px 20px 60px" }}>
      <h1 style={{ fontSize: 28, margin: 0 }}>Artikelen</h1>
      <p style={{ color: "#6F5A48", fontSize: 17, lineHeight: 1.6, margin: "8px 0 20px" }}>
        Lezen over sterk blijven. Rustig, en in gewone taal.
      </p>

      {groepen.length === 0 && (
        <p style={{ fontSize: 17, color: "#2B1B0E" }}>Er staan nog geen artikelen. Ze komen binnenkort.</p>
      )}

      {/* Snel naar een onderwerp. Alleen zinvol als er meer dan één kopje is. */}
      {groepen.length > 1 && (
        <nav aria-label="Onderwerpen" style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 8 }}>
          {groepen.map((groep) => (
            <a
              key={groep.categorie}
              href={`#${anker(groep.categorie)}`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: 52,
                padding: "0 18px",
                background: "#FFFFFF",
                border: "2px solid #F3E4C8",
                borderRadius: 999,
                fontWeight: 700,
                fontSize: 16,
                color: "#B34500",
                textDecoration: "none",
              }}
            >
              {groep.categorie}
            </a>
          ))}
        </nav>
      )}

      {groepen.map((groep) => (
        <section key={groep.categorie} id={anker(groep.categorie)} style={{ scrollMarginTop: 96, marginTop: 32 }}>
          <h2 style={{ fontSize: 23, margin: "0 0 14px" }}>{groep.categorie}</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))",
              gap: 16,
            }}
          >
            {groep.artikelen.map((artikel) => (
              <Link
                key={artikel.slug}
                href={artikelPad(artikel)}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  background: "#FFFFFF",
                  border: "2px solid #F3E4C8",
                  borderRadius: 24,
                  padding: "22px 22px",
                  textDecoration: "none",
                  color: "#2B1B0E",
                }}
              >
                {artikel.concept && <ConceptLabel />}
                <h3 style={{ fontSize: 20, margin: 0, lineHeight: 1.3 }}>{artikel.titel}</h3>
                <p style={{ color: "#5A4636", fontSize: 16, lineHeight: 1.6, margin: "8px 0 0" }}>{artikel.samenvatting}</p>
                <span style={{ marginTop: "auto", paddingTop: 12, fontWeight: 700, fontSize: 16, color: "#B34500" }}>
                  Lees het artikel →
                </span>
              </Link>
            ))}
          </div>
        </section>
      ))}

      {groepen.length > 0 && (
        <p style={{ color: "#6F5A48", fontSize: 16, lineHeight: 1.6, marginTop: 32 }}>
          Meer artikelen volgen binnenkort. De artikelen geven algemene informatie en zijn geen medisch advies.
          Twijfel je over je gezondheid? Overleg dan met je huisarts.
        </p>
      )}
    </div>
  );
}

function ConceptLabel() {
  return (
    <span
      style={{
        display: "inline-block",
        marginBottom: 10,
        background: "#FFF1DC",
        color: "#9E5A18",
        borderRadius: 999,
        padding: "4px 12px",
        fontWeight: 700,
        fontSize: 15,
      }}
    >
      Concept, staat niet op de live site
    </span>
  );
}
