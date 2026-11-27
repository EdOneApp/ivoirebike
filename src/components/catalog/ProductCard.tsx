"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Heart, Plus } from "lucide-react";
import { fcfa, getCategory, type Product } from "@/lib/data";
import { photo } from "@/lib/media";
import { useQuote } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function ProductCard({ p, index = 0, priority }: { p: Product; index?: number; priority?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [8, -8]), { stiffness: 150, damping: 15 });
  const ry = useSpring(useTransform(mx, [0, 1], [-10, 10]), { stiffness: 150, damping: 15 });
  const gx = useTransform(mx, (v) => `${v * 100}%`);
  const gy = useTransform(my, (v) => `${v * 100}%`);
  const add = useQuote((s) => s.add);
  const favs = useQuote((s) => s.favorites);
  const toggleFav = useQuote((s) => s.toggleFav);
  const fav = favs.includes(p.slug);
  const cat = getCategory(p.category);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-5% 0px" }}
      transition={{ duration: 1, delay: (index % 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1200 }}
    >
      <motion.div
        ref={ref}
        onPointerMove={(e) => {
          const r = ref.current!.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width);
          my.set((e.clientY - r.top) / r.height);
        }}
        onPointerLeave={() => {
          mx.set(0.5);
          my.set(0.5);
        }}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-ib-coal"
      >
        <Link href={`/catalogue/${p.slug}`} data-cursor="Voir" className="block">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src={photo(p.images[0], 900)}
              alt={p.name}
              fill
              priority={priority}
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
              className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-110"
            />
            {p.images[1] && (
              <Image
                src={photo(p.images[1], 900)}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            <motion.div
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: useTransform([gx, gy], ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.18), transparent 45%)`) }}
            />
            <div className="absolute left-4 top-4 flex gap-2" style={{ transform: "translateZ(40px)" }}>
              {p.badge && (
                <span
                  className={cn(
                    "rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em]",
                    p.badge === "Promo" ? "bg-white text-ib-black" : "bg-ib-red text-white",
                  )}
                >
                  {p.badge}
                </span>
              )}
              {p.gender === "femme" && (
                <span className="rounded-full bg-black/60 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] backdrop-blur">Femme</span>
              )}
            </div>
            <div className="absolute inset-x-0 bottom-0 p-5" style={{ transform: "translateZ(50px)" }}>
              <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.25em] text-ib-red">{cat?.name}</p>
              <h3 className="font-display text-xl font-bold leading-tight md:text-2xl">{p.name}</h3>
              <p className="mt-1 line-clamp-1 text-sm text-white/60">{p.short}</p>
              <div className="mt-4 flex items-end justify-between">
                <div>
                  {p.oldPrice && <p className="text-xs text-white/40 line-through">{fcfa(p.oldPrice)}</p>}
                  <p className="text-lg font-bold">{fcfa(p.price)}</p>
                </div>
                {p.cc && (
                  <span className="rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] text-white/70">{p.cc} cm³</span>
                )}
              </div>
            </div>
          </div>
        </Link>
        <div className="absolute right-4 top-4 flex flex-col gap-2" style={{ transform: "translateZ(60px)" }}>
          <button
            onClick={() => toggleFav(p.slug)}
            aria-label="Favori"
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-full backdrop-blur transition",
              fav ? "bg-ib-red text-white" : "bg-black/50 text-white hover:bg-ib-red",
            )}
          >
            <Heart size={16} fill={fav ? "currentColor" : "none"} />
          </button>
          <button
            onClick={() => add({ slug: p.slug, name: p.name, price: p.price, image: p.images[0], color: p.colors[0]?.name })}
            aria-label="Ajouter à ma sélection"
            className="flex h-10 w-10 translate-x-14 items-center justify-center rounded-full bg-white text-ib-black transition-all duration-500 ease-out-expo hover:bg-ib-red hover:text-white group-hover:translate-x-0"
          >
            <Plus size={18} />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
