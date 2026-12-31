import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { vindArtikel, zichtbareArtikelen } from "@/lib/artikelen";

// Eén artikel. De tekst komt uit lib/artikelen.ts; hier wordt niets verzonnen.
// Heeft een artikel al een eigen pagina (veld `pad`), dan sturen we daarheen door.

type ArtikelProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return zichtbareArtikelen().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: ArtikelProps): Promise<Metadata> {
  const { slug } = await params;
  const artikel = vindArtikel(slug);
  if (!artikel) return {};
  return { title: `${artikel.titel} | Blijf Sterk`, description: artikel.samenvatting };
}

export default async function ArtikelPagina({ params }: ArtikelProps) {
  const { slug } = await params;
  const artikel = vindArtikel(slug);
  if (!artikel) notFound();
  if (artikel.pad) redirect(artikel.pad);

  return (
    <article style={{ maxWidth: 720, margin: "0 auto", padding: "24px 20px 60px" }}>
      <Link
        href="/artikelen"
        style={{ display: "inline-block", padding: "8px 0", fontSize: 16, fontWeight: 700, color: "#B34500", textDecoration: "none" }}
      >
        ← Alle artikelen
      </Link>

      {artikel.concept && (
        <p
          style={{
            background: "#FFF1DC",
            border: "2px solid #FFBE0A",
            borderRadius: 14,
            padding: "12px 16px",
            margin: "12px 0 0",
            fontSize: 16,
            fontWeight: 700,
            color: "#2B1B0E",
          }}
        >
          Concept. Dit artikel staat niet op de live site.
        </p>
      )}

      <h1 style={{ fontSize: "clamp(28px, 4.5vw, 38px)", lineHeight: 1.2, margin: "16px 0 0", fontWeight: 800 }}>
        {artikel.titel}
      </h1>
      <p style={{ fontSize: 18, color: "#4A3624", lineHeight: 1.65, margin: "14px 0 0" }}>{artikel.samenvatting}</p>

      <div style={{ background: "#FFFFFF", border: "1px solid #F3E4C8", borderRadius: 24, padding: "24px 22px", marginTop: 24 }}>
        {(artikel.inhoud ?? []).map((blok, i) => (
          <div key={i} style={{ marginTop: i === 0 ? 0 : 20 }}>
            {blok.kop && <h2 style={{ fontSize: 21, margin: "0 0 8px" }}>{blok.kop}</h2>}
            <p style={{ fontSize: 17, lineHeight: 1.7, color: "#2B1B0E", margin: 0 }}>{blok.tekst}</p>
          </div>
        ))}
      </div>

      {artikel.bronnen && artikel.bronnen.length > 0 && (
        <section style={{ marginTop: 24 }}>
          <h2 style={{ fontSize: 19, margin: "0 0 8px" }}>Bronnen</h2>
          <ul style={{ margin: 0, paddingLeft: 22, fontSize: 16, lineHeight: 1.6, color: "#2B1B0E" }}>
            {artikel.bronnen.map((bron) => (
              <li key={bron.url} style={{ marginTop: 6 }}>
                <a
                  href={bron.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#B34500", fontWeight: 700, overflowWrap: "anywhere" }}
                >
                  {bron.titel}
                </a>
                <span style={{ color: "#6F5A48" }}>
                  {" "}
                  {bron.uitgever}, {bron.jaar}.
                </span>
              </li>
            ))}
          </ul>
          <p style={{ fontSize: 16, lineHeight: 1.6, color: "#6F5A48", margin: "14px 0 0" }}>
            Dit artikel geeft algemene informatie en is geen medisch advies. Twijfel je, ben je ziek of gebruik je
            medicijnen? Overleg dan met je huisarts.
          </p>
        </section>
      )}

      <Link
        href="/oefeningen"
        style={{
          display: "flex", alignItems: "center", justifyContent: "center", minHeight: 54, borderRadius: 999,
          fontWeight: 700, fontSize: 16.5, textDecoration: "none", color: "#3A1E00", marginTop: 28,
          background: "linear-gradient(135deg,#FFBE0A,#FF8601)",
        }}
      >
        Bekijk de oefeningen
      </Link>
      <Link
        href="/trainer-zoeken"
        style={{
          display: "flex", alignItems: "center", justifyContent: "center", minHeight: 52, marginTop: 8,
          fontWeight: 700, fontSize: 16, color: "#B34500", textAlign: "center",
        }}
      >
        Liever met begeleiding? Vind een trainer bij jou in de buurt
      </Link>
    </article>
  );
}
