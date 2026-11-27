import { notFound } from "next/navigation";
import { categories } from "@/data/catalog";
import { Heading, CTA } from "@/components/ui";
import Catalog from "@/components/Catalog";
export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return { title: categories.find((c) => c.slug === slug)?.name };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = categories.find((c) => c.slug === slug);
  if (!c) notFound();
  return (
    <>
      <Heading
        eyebrow={c.name}
        title={c.line}
        text="Une sélection d’inspirations pour trouver le bon feeling. La moto adaptée à votre usage se confirme avec l’équipe et à l’essayage."
      />
      <Catalog key={c.slug} initialCategory={c.slug} />
      <CTA />
    </>
  );
}
