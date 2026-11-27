"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Check, ChevronLeft, ChevronRight, Heart, MessageCircle, Phone, ShieldCheck, Truck, Wrench, Star, ArrowLeft } from "lucide-react";
import { BRAND, fcfa, getCategory, PRODUCTS, waLink, type Product } from "@/lib/data";
import { photo } from "@/lib/media";
import { useQuote } from "@/lib/store";
import Button from "@/components/ui/Button";
import ProductCard from "./ProductCard";
import { Eyebrow } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export default function ProductDetail({ p }: { p: Product }) {
  const [img, setImg] = useState(0);
  const [color, setColor] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const add = useQuote((s) => s.add);
  const favs = useQuote((s) => s.favorites);
  const toggleFav = useQuote((s) => s.toggleFav);
  const cat = getCategory(p.category);
  const related = PRODUCTS.filter((x) => x.kind === p.kind && x.slug !== p.slug && (x.category === p.category || x.gender === p.gender)).slice(0, 4);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const bigY = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);
  const monthly = Math.round(p.price / 12 / 1000) * 1000;

  const next = (d: number) => setImg((i) => (i + d + p.images.length) % p.images.length);

  return (
    <>
      <section ref={heroRef} className="relative overflow-hidden pb-20 pt-28 md:pt-36">
        <motion.p
          style={{ y: bigY }}
          className="pointer-events-none absolute left-0 right-0 top-24 select-none whitespace-nowrap text-center font-display text-[18vw] font-black uppercase leading-none text-white/[0.035]"
        >
          {p.name.split(" ")[0]}
        </motion.p>
        <div className="container-ib relative">
          <Link href={p.kind === "moto" ? "/catalogue" : "/equipements"} className="mb-8 inline-flex items-center gap-2 text-sm text-white/50 hover:text-white">
            <ArrowLeft size={16} /> Retour au {p.kind === "moto" ? "catalogue" : "rayon équipements"}
          </Link>
          <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
            {/* Galerie */}
            <div>
              <div
                className="relative aspect-[4/3] overflow-hidden rounded-[32px] border border-white/10 bg-ib-coal"
                onPointerMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
                }}
                onPointerLeave={() => setZoom(null)}
                data-cursor="Zoom"
              >
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={img}
                    className="absolute inset-0"
                    initial={{ clipPath: "inset(0 0 0 100%)" }}
                    animate={{ clipPath: "inset(0 0 0 0%)" }}
                    exit={{ opacity: 0.5 }}
                    transition={{ duration: 0.9, ease: [0.87, 0, 0.13, 1] }}
                  >
                    <Image
                      src={photo(p.images[img], 2000)}
                      alt={p.name}
                      fill
                      priority
                      sizes="(max-width:1024px) 100vw, 60vw"
                      className="object-cover transition-transform duration-300"
                      style={zoom ? { transform: "scale(1.8)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
                    />
                  </motion.div>
                </AnimatePresence>
                {p.badge && <span className="absolute left-5 top-5 z-10 rounded-full bg-ib-red px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em]">{p.badge}</span>}
                {p.images.length > 1 && (
                  <div className="absolute bottom-5 right-5 z-10 flex gap-2">
                    <button onClick={() => next(-1)} className="flex h-11 w-11 items-center justify-center rounded-full bg-black/60 backdrop-blur hover:bg-ib-red" aria-label="Précédente">
                      <ChevronLeft size={18} />
                    </button>
                    <button onClick={() => next(1)} className="flex h-11 w-11 items-center justify-center rounded-full bg-black/60 backdrop-blur hover:bg-ib-red" aria-label="Suivante">
                      <ChevronRight size={18} />
                    </button>
                  </div>
                )}
              </div>
              <div className="mt-4 flex gap-3">
                {p.images.map((im, i) => (
                  <button
                    key={im}
                    onClick={() => setImg(i)}
                    className={cn("relative aspect-[4/3] w-28 overflow-hidden rounded-2xl border-2 transition", i === img ? "border-ib-red" : "border-transparent opacity-50 hover:opacity-100")}
                  >
                    <Image src={photo(im, 300)} alt="" fill sizes="120px" className="object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Infos */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.3em] text-ib-red">
                {cat?.name} · {p.gender === "femme" ? "Femme" : p.gender === "homme" ? "Homme" : "Mixte"}
              </p>
              <h1 className="font-display text-[clamp(2.2rem,4.5vw,4rem)] font-black uppercase leading-[0.95]">{p.name}</h1>
              <div className="mt-3 flex items-center gap-2 text-sm text-white/60">
                <span className="flex text-ib-red">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} fill={i < Math.round(p.rating) ? "currentColor" : "none"} />
                  ))}
                </span>
                {p.rating.toFixed(1)} / 5
              </div>
              <p className="mt-6 text-lg text-white/75">{p.description}</p>

              <div className="mt-8 flex items-end gap-4">
                <p className="font-display text-4xl font-black">{fcfa(p.price)}</p>
                {p.oldPrice && <p className="pb-1 text-white/40 line-through">{fcfa(p.oldPrice)}</p>}
              </div>
              {p.kind === "moto" && (
                <p className="mt-2 text-sm text-white/50">
                  ou environ <span className="font-semibold text-white">{fcfa(monthly)}/mois</span> sur 12 mois (sous réserve d&apos;acceptation)
                </p>
              )}

              {p.colors.length > 0 && (
                <div className="mt-8">
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.3em] text-white/40">
                    Coloris : <span className="text-white">{p.colors[color].name}</span>
                  </p>
                  <div className="flex gap-3">
                    {p.colors.map((c, i) => (
                      <button
                        key={c.name}
                        onClick={() => setColor(i)}
                        aria-label={c.name}
                        className={cn("h-11 w-11 rounded-full border-2 p-1 transition", i === color ? "border-ib-red" : "border-white/15")}
                      >
                        <span className="block h-full w-full rounded-full" style={{ background: c.hex }} />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8 flex flex-wrap gap-3">
                <Button onClick={() => add({ slug: p.slug, name: p.name, price: p.price, image: p.images[0], color: p.colors[color]?.name })} className="flex-1">
                  Ajouter à ma sélection
                </Button>
                <button
                  onClick={() => toggleFav(p.slug)}
                  className={cn(
                    "flex h-[52px] w-[52px] items-center justify-center rounded-full border transition",
                    favs.includes(p.slug) ? "border-ib-red bg-ib-red" : "border-white/20 hover:border-ib-red",
                  )}
                  aria-label="Favori"
                >
                  <Heart size={18} fill={favs.includes(p.slug) ? "currentColor" : "none"} />
                </button>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <a
                  href={waLink(`Bonjour Ivoire Bike, je suis intéressé(e) par : ${p.name} (${p.colors[color]?.name ?? ""}) à ${fcfa(p.price)}. Est-il disponible ?`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-4 text-xs font-bold uppercase tracking-[0.15em] text-white"
                >
                  <MessageCircle size={16} /> WhatsApp
                </a>
                <a href={`tel:${BRAND.phoneRaw}`} className="flex items-center justify-center gap-2 rounded-full border border-white/20 py-4 text-xs font-bold uppercase tracking-[0.15em] hover:border-ib-red">
                  <Phone size={16} /> Appeler
                </a>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3 text-center text-xs text-white/60">
                {[
                  [ShieldCheck, p.kind === "moto" ? "Garantie 2 ans" : "Produit certifié"],
                  [Truck, "Livraison Abidjan"],
                  [Wrench, p.kind === "moto" ? "1ʳᵉ révision offerte" : "Échange 14 jours"],
                ].map(([Icon, l], i) => {
                  const I = Icon as typeof ShieldCheck;
                  return (
                    <div key={i} className="rounded-2xl border border-white/10 p-4">
                      <I className="mx-auto mb-2 text-ib-red" size={20} />
                      {l as string}
                    </div>
                  );
                })}
              </div>
              <p className="mt-4 text-xs text-white/40">{p.stock <= 3 ? `⚡ Plus que ${p.stock} en stock` : "En stock · disponible immédiatement"}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Fiche technique */}
      <section className="relative border-t border-white/10 bg-ib-ink py-24">
        <div className="container-ib grid gap-16 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <Eyebrow>Points forts</Eyebrow>
            <h2 className="font-display text-4xl font-black uppercase leading-none md:text-5xl">
              Ce qui la rend <span className="text-ib-red">unique</span>
            </h2>
            <ul className="mt-10 space-y-4">
              {p.highlights.map((h, i) => (
                <motion.li
                  key={h}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.7 }}
                  className="flex items-center gap-4 border-b border-white/10 pb-4 text-lg"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ib-red">
                    <Check size={16} />
                  </span>
                  {h}
                </motion.li>
              ))}
            </ul>
          </div>
          <div>
            <Eyebrow>Fiche technique</Eyebrow>
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[28px] border border-white/10 bg-white/10">
              {p.specs.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="carbon p-6"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/45">{s.label}</p>
                  <p className="mt-2 font-display text-xl font-bold">{s.value}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-ib-black py-24">
          <div className="container-ib">
            <Eyebrow>Vous aimerez aussi</Eyebrow>
            <h2 className="mb-12 font-display text-4xl font-black uppercase md:text-5xl">Dans le même esprit</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r, i) => (
                <ProductCard key={r.slug} p={r} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
