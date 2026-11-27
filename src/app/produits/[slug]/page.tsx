import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/catalog";
import { Picture, Notice, ProductGrid, CTA } from "@/components/ui";
import ProductActions from "@/components/ProductActions";
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = products.find((p) => p.slug === slug);
  return { title: p?.name, description: p?.intro };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = products.find((p) => p.slug === slug);
  if (!p) notFound();
  return (
    <>
      <div className="breadcrumbs wrap">
        <Link href={p.type === "moto" ? "/catalogue/" : "/equipements/"}>
          {p.type === "moto" ? "Nos motos" : "Équipements"}
        </Link>
        <span>/</span>
        <span>{p.name}</span>
      </div>
      <section className="product-detail wrap">
        <div className="product-stage">
          <span className="stage-word">
            {p.type === "moto" ? "RIDE." : "READY."}
          </span>
          <Picture name={p.image} alt={`${p.name}, illustration`} />
          <span className="stage-caption">
            Visuel illustratif · {p.colors.join(" / ")}
          </span>
        </div>
        <div className="product-intro">
          <span className="eyebrow">
            {p.tag} ·{" "}
            {p.visual === "photo"
              ? "Photo · sélection illustrative"
              : p.type === "moto"
                ? "Concept moto"
                : "Gamme illustrative"}
          </span>
          <h1>{p.name}</h1>
          <p>{p.intro}</p>
          <strong className="price-label">
            Prix & disponibilité sur demande
          </strong>
          <ProductActions slug={p.slug} />
          <Link className="underlined" href="/selection/">
            Voir ma sélection & comparer
          </Link>
        </div>
      </section>
      <section className="product-story wrap">
        <div>
          <span className="eyebrow">Dans le détail</span>
          <h2>
            Le bon choix
            <br />
            se prépare.
          </h2>
          <ul className="feature-list">
            {p.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Repères indicatifs</h3>
          {p.specs.map(([k, v]) => (
            <div className="spec" key={k}>
              <span>{k}</span>
              <strong>{v}</strong>
            </div>
          ))}
          <Notice />
        </div>
      </section>
      <section className="wrap section">
        <div className="section-top">
          <div>
            <span className="eyebrow">Et si…</span>
            <h2>D’autres envies ?</h2>
          </div>
        </div>
        <ProductGrid
          items={products
            .filter((i) => i.slug !== p.slug && i.type === p.type)
            .slice(0, 3)}
        />
      </section>
      <CTA />
    </>
  );
}
