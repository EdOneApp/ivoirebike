import { notFound } from "next/navigation";
import { guides } from "@/data/catalog";
import { Heading, CTA } from "@/components/ui";
export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return { title: guides.find((g) => g.slug === slug)?.title };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const g = guides.find((g) => g.slug === slug);
  if (!g) notFound();
  return (
    <>
      <Heading eyebrow={g.category} title={g.title} text={g.text} />
      <article className="reading wrap">
        {g.steps.map(([h, t]) => (
          <section key={h}>
            <h2>{h}</h2>
            <p>{t}</p>
          </section>
        ))}
        <p className="notice">
          Informations générales de découverte. Pour les caractéristiques,
          l’entretien et la sécurité, suivez le manuel du constructeur et les
          conseils d’un professionnel qualifié.
        </p>
      </article>
      <CTA />
    </>
  );
}
