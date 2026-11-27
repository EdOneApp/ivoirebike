import { notFound } from "next/navigation";
import { services } from "@/data/catalog";
import { Heading, Picture } from "@/components/ui";
import ContactForm from "@/components/ContactForm";
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return { title: services.find((s) => s.slug === slug)?.title };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = services.find((s) => s.slug === slug);
  if (!s) notFound();
  return (
    <>
      <Heading eyebrow={s.title} title={s.line} text={s.text} />
      <section className="wrap two-col section">
        <div>
          <Picture
            name={s.image}
            alt="Illustration de réparation moto"
            className="rounded-photo"
          />
          <h2>Préparons votre demande.</h2>
          <ul className="feature-list">
            {s.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          <p className="notice">
            Service proposé dans ce concept de site. Disponibilité, zone
            d’intervention, tarifs et pièces à confirmer. Aucun engagement de
            délai ni réparation à distance.
          </p>
        </div>
        <ContactForm
          initial={
            slug === "domicile"
              ? "Demander une intervention à domicile"
              : "Atelier / entretien"
          }
        />
      </section>
    </>
  );
}
