import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { CATEGORIES, PRODUCTS } from "@/lib/data";
import { photo, PH } from "@/lib/media";
import { Reveal, Eyebrow } from "@/components/ui/Reveal";

export const metadata: Metadata = { title: "Catégories", description: "Toutes les catégories de motos et d'équipements Ivoire Bike." };

export default function CategoriesPage() {
  const groups = [
    { title: "Motos", kind: "moto" as const, base: "/catalogue" },
    { title: "Équipements", kind: "equipement" as const, base: "/equipements" },
  ];
  return (
    <>
      <PageHeader eyebrow="Univers" title="Toutes nos" accent="catégories" image={PH.rowBikes} text="Motos pour lui et pour elle, équipements et accessoires : explorez chaque univers Ivoire Bike." />
      {groups.map((g) => (
        <section key={g.kind} className="container-ib py-20">
          <Eyebrow>{g.title}</Eyebrow>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.filter((c) => c.kind === g.kind).map((c, i) => {
              const n = PRODUCTS.filter((p) => p.category === c.slug).length;
              return (
                <Reveal key={c.slug} delay={(i % 3) * 0.08}>
                  <Link href={`${g.base}?categorie=${c.slug}`} data-cursor="Explorer" className="group relative block aspect-[4/5] overflow-hidden rounded-[28px] md:aspect-[3/4]">
                    <Image src={photo(c.image, 1000)} alt={c.name} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                    <div className="absolute inset-0 bg-ib-red/0 mix-blend-multiply transition-colors duration-700 group-hover:bg-ib-red/35" />
                    <div className="absolute inset-x-0 bottom-0 p-8">
                      <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-ib-red">{c.tagline}</p>
                      <h2 className="mt-2 font-display text-3xl font-black uppercase">{c.name}</h2>
                      <p className="mt-3 text-white/65">{c.description}</p>
                      <div className="mt-6 flex items-center justify-between">
                        <span className="font-mono text-xs text-white/50">{n} produits</span>
                        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 transition-all duration-500 group-hover:rotate-45 group-hover:border-ib-red group-hover:bg-ib-red">
                          <ArrowUpRight size={18} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </section>
      ))}
    </>
  );
}
