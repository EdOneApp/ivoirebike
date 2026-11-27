import Link from "next/link";
import { guides } from "@/data/catalog";
import { Heading, Picture } from "@/components/ui";
export const metadata = { title: "Le carnet de route" };
export default function Page() {
  return (
    <>
      <Heading
        eyebrow="Le carnet de route"
        title="Des envies. De bons repères."
        text="Quelques pistes pour choisir, vous équiper et préparer vos trajets."
      />
      <section className="wrap section journal-grid">
        {guides.map((g, i) => (
          <Link href={`/guide/${g.slug}/`} key={g.slug}>
            <Picture
              name={["lifestyle", "hero", "detail"][i]}
              alt="Illustration du carnet de route"
            />
            <span className="eyebrow">{g.category}</span>
            <h2>{g.title}</h2>
            <p>{g.text}</p>
            <span>Lire le carnet</span>
          </Link>
        ))}
      </section>
    </>
  );
}
