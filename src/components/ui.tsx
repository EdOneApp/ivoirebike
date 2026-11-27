import Link from "next/link";
import Image from "next/image";
import { products, type Product, catalogNotice } from "@/data/catalog";
export function Picture({
  name,
  alt = "",
  className = "",
  priority = false,
}: {
  name: string;
  alt?: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      className={className}
      src={`/images/${name}.webp`}
      alt={alt}
      width={1600}
      height={1000}
      priority={priority}
    />
  );
}
export function Button({
  href,
  children,
  light = false,
}: {
  href: string;
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <Link className={`button ${light ? "light" : ""}`} href={href}>
      {children}
    </Link>
  );
}
export function Heading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <header className="page-head">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      {text && <p>{text}</p>}
    </header>
  );
}
export function Notice() {
  return <p className="notice">{catalogNotice}</p>;
}
export function Card({ product: p }: { product: Product }) {
  return (
    <Link className="product-card" href={`/produits/${p.slug}/`}>
      <div className="product-picture">
        <span className="product-tag">{p.tag}</span>
        <Picture
          name={p.image}
          alt={`${p.name} — ${p.visual === "photo" ? "photographie illustrative" : "illustration du concept"}`}
        />
        <span className="card-circle">Voir</span>
      </div>
      <div className="product-meta">
        <div>
          <small>
            {p.visual === "photo"
              ? "Photo · sélection illustrative"
              : p.type === "moto"
                ? "Concept moto"
                : "Équipement illustratif"}
          </small>
          <h3>{p.name}</h3>
        </div>
        <span>Sur devis</span>
      </div>
    </Link>
  );
}
export function ProductGrid({
  items = products
    .filter((p) => p.type === "moto" && p.visual === "photo")
    .slice(0, 4),
}: {
  items?: Product[];
}) {
  return (
    <div className="product-grid">
      {items.map((p) => (
        <Card key={p.slug} product={p} />
      ))}
    </div>
  );
}
export function CTA() {
  return (
    <section className="contact-band wrap">
      <span className="eyebrow">On en parle ?</span>
      <h2>
        Votre prochaine
        <br />
        histoire commence ici.
      </h2>
      <Button href="/contact/">Parlons de votre projet</Button>
      <a className="phone-link" href="tel:+2250160700000">
        +225 01 60 70 00 00
      </a>
    </section>
  );
}
