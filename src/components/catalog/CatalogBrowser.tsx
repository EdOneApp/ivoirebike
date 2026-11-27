"use client";
import { useMemo, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES, PRODUCTS, fcfa, type Kind } from "@/lib/data";
import ProductCard from "./ProductCard";
import { cn } from "@/lib/utils";

const SORTS = [
  { v: "pop", l: "Popularité" },
  { v: "asc", l: "Prix croissant" },
  { v: "desc", l: "Prix décroissant" },
  { v: "new", l: "Nouveautés" },
];

export default function CatalogBrowser({ kind }: { kind: Kind }) {
  const sp = useSearchParams();
  const router = useRouter();
  const cats = CATEGORIES.filter((c) => c.kind === kind);
  const all = PRODUCTS.filter((p) => p.kind === kind);
  const maxPrice = Math.max(...all.map((p) => p.price));

  const [cat, setCat] = useState<string>(sp.get("categorie") ?? "all");
  const [genre, setGenre] = useState<string>(sp.get("genre") ?? "all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("pop");
  const [budget, setBudget] = useState(maxPrice);
  const [panel, setPanel] = useState(false);

  useEffect(() => {
    setCat(sp.get("categorie") ?? "all");
    setGenre(sp.get("genre") ?? "all");
  }, [sp]);

  const updateUrl = (c: string, g: string) => {
    const params = new URLSearchParams();
    if (c !== "all") params.set("categorie", c);
    if (g !== "all") params.set("genre", g);
    router.replace(`?${params.toString()}`, { scroll: false });
  };

  const list = useMemo(() => {
    let l = all.filter(
      (p) =>
        (cat === "all" || p.category === cat) &&
        (genre === "all" || p.gender === genre || p.gender === "mixte") &&
        p.price <= budget &&
        (q === "" || (p.name + p.short + p.category).toLowerCase().includes(q.toLowerCase())),
    );
    if (sort === "asc") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "desc") l = [...l].sort((a, b) => b.price - a.price);
    if (sort === "pop") l = [...l].sort((a, b) => b.rating - a.rating);
    if (sort === "new") l = [...l].sort((a, b) => Number(b.badge === "Nouveau") - Number(a.badge === "Nouveau"));
    return l;
  }, [all, cat, genre, budget, q, sort]);

  const Filters = (
    <div className="space-y-8">
      <div>
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.3em] text-white/40">Catégorie</p>
        <div className="flex flex-wrap gap-2">
          {[{ slug: "all", name: "Tout" }, ...cats].map((c) => (
            <button
              key={c.slug}
              onClick={() => {
                setCat(c.slug);
                updateUrl(c.slug, genre);
              }}
              className={cn(
                "rounded-full border px-4 py-2 text-sm transition",
                cat === c.slug ? "border-ib-red bg-ib-red text-white" : "border-white/15 text-white/70 hover:border-white/40",
              )}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.3em] text-white/40">Pour</p>
        <div className="flex gap-2">
          {[
            ["all", "Tous"],
            ["homme", "Homme"],
            ["femme", "Femme"],
          ].map(([v, l]) => (
            <button
              key={v}
              onClick={() => {
                setGenre(v);
                updateUrl(cat, v);
              }}
              className={cn(
                "flex-1 rounded-full border px-4 py-2 text-sm transition",
                genre === v ? "border-white bg-white text-ib-black" : "border-white/15 text-white/70 hover:border-white/40",
              )}
            >
              {l}
            </button>
          ))}
        </div>
      </div>
      <div>
        <div className="mb-3 flex justify-between font-mono text-[11px] uppercase tracking-[0.3em] text-white/40">
          <span>Budget max</span>
          <span className="text-white">{fcfa(budget)}</span>
        </div>
        <input type="range" min={0} max={maxPrice} step={kind === "moto" ? 50000 : 5000} value={budget} onChange={(e) => setBudget(+e.target.value)} className="w-full accent-[#e10600]" />
      </div>
    </div>
  );

  return (
    <section className="container-ib relative py-16 md:py-24">
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 md:max-w-md">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-white/40" size={18} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={kind === "moto" ? "Rechercher une moto..." : "Rechercher un équipement..."}
            className="w-full rounded-full border border-white/15 bg-white/[0.03] py-4 pl-14 pr-5 outline-none transition focus:border-ib-red"
          />
        </div>
        <div className="flex items-center gap-3">
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full border border-white/15 bg-ib-black px-5 py-4 text-sm outline-none focus:border-ib-red">
            {SORTS.map((s) => (
              <option key={s.v} value={s.v}>
                {s.l}
              </option>
            ))}
          </select>
          <button onClick={() => setPanel(true)} className="flex items-center gap-2 rounded-full border border-white/15 px-5 py-4 text-sm lg:hidden">
            <SlidersHorizontal size={16} /> Filtres
          </button>
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-[280px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-28 rounded-[28px] border border-white/10 bg-white/[0.02] p-6">{Filters}</div>
        </aside>
        <div>
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-white/40">
            {list.length} résultat{list.length > 1 ? "s" : ""}
          </p>
          <motion.div layout className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((p, i) => (
                <motion.div key={p.slug} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.5 }}>
                  <ProductCard p={p} index={i} priority={i < 3} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          {list.length === 0 && (
            <div className="rounded-[28px] border border-dashed border-white/15 p-16 text-center text-white/50">
              Aucun résultat avec ces filtres. Essayez d&apos;élargir votre recherche.
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {panel && (
          <motion.div className="fixed inset-0 z-[80] flex items-end bg-black/70 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPanel(false)}>
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="max-h-[85vh] w-full overflow-y-auto rounded-t-[28px] border-t border-white/10 bg-ib-ink p-6"
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
            >
              <div className="mb-6 flex items-center justify-between">
                <p className="font-display text-xl font-bold">Filtres</p>
                <button onClick={() => setPanel(false)} aria-label="Fermer">
                  <X />
                </button>
              </div>
              {Filters}
              <button onClick={() => setPanel(false)} className="mt-8 w-full rounded-full bg-ib-red py-4 text-sm font-bold uppercase tracking-[0.2em]">
                Voir {list.length} résultats
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
