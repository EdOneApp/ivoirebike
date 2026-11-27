import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS, getProduct, fcfa } from "@/lib/data";
import { photo } from "@/lib/media";
import ProductDetail from "@/components/catalog/ProductDetail";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: `${p.short} ${fcfa(p.price)} chez Ivoire Bike, Abidjan.`,
    openGraph: { images: [photo(p.images[0], 1200)] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  return (
    <>
      <ProductDetail p={p} />
    </>
  );
}
