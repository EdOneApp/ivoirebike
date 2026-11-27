export const dynamic = "force-static";
import { products, categories, services, guides } from "@/data/catalog";
export default function sitemap() {
  const paths = [
    "",
    "catalogue",
    "equipements",
    "selection",
    "atelier",
    "showroom",
    "contact",
    "a-propos",
    "guide",
    "mentions-legales",
    "confidentialite",
    "conditions",
    "credits",
    ...products.map((p) => "produits/" + p.slug),
    ...categories.map((p) => "categories/" + p.slug),
    ...services.map((p) => "services/" + p.slug),
    ...guides.map((p) => "guide/" + p.slug),
  ];
  return paths.map((path) => ({
    url: "https://ivoirebike.myoctogone.com/" + (path ? path + "/" : ""),
    lastModified: new Date("2026-11-27"),
    changeFrequency: "monthly" as const,
    priority: path ? 0.7 : 1,
  }));
}
