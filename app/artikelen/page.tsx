import type { Metadata } from "next";
import Link from "next/link";
import { artikelPad, zichtbareArtikelen } from "@/lib/artikelen";

export const metadata: Metadata = {
  title: "Artikelen | Blijf Sterk",
  description: "Artikelen van Blijf Sterk over sterk blijven na je 55e.",
};

// De lijst met artikelen. De artikelen zelf staan in lib/artikelen.ts.
export default function ArtikelenPagina() {
  const artikelen = zichtbareArtikelen();

  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: "24px 20px 60px" }}>
      <h1 style={{ fontSize: 28, margin: 0 }}>Artikelen</h1>
      <p style={{ color: "#6F5A48", fontSize: 17, lineHeight: 1.6, margin: "8px 0 24px" }}>
        Lezen over sterk blijven. Rustig, en in gewone taal.
      </p>

      {artikelen.length === 0 && (
        <p style={{ fontSize: 17, color: "#2B1B0E" }}>Er staan nog geen artikelen. Ze komen binnenkort.</p>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {artikelen.map((artikel) => (
          <Link
            key={artikel.slug}
            href={artikelPad(artikel)}
            style={{
              display: "block",
              background: "#FFFFFF",
              border: "2px solid #F3E4C8",
              borderRadius: 24,
              padding: "22px 22px",
              textDecoration: "none",
              color: "#2B1B0E",
            }}
          >
            {artikel.concept && <ConceptLabel />}
            <h2 style={{ fontSize: 21, margin: 0, lineHeight: 1.3 }}>{artikel.titel}</h2>
            <p style={{ color: "#5A4636", fontSize: 16, lineHeight: 1.6, margin: "8px 0 0" }}>{artikel.samenvatting}</p>
            <span style={{ display: "inline-block", marginTop: 12, fontWeight: 700, fontSize: 16, color: "#B34500" }}>
              Lees het artikel →
            </span>
          </Link>
        ))}
      </div>

      {artikelen.length > 0 && (
        <p style={{ color: "#6F5A48", fontSize: 16, marginTop: 24 }}>Meer artikelen volgen binnenkort.</p>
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
