"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { fcfa, getProduct } from "@/lib/data";
import { photo } from "@/lib/media";
import { Eyebrow, SplitTitle } from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";

const FEATURED = ["furia-600-rr", "street-650-n", "lagune-900-cruiser", "savane-450-adventure", "bella-150"].map((s) => getProduct(s)!);

export default function Showroom() {
  const [active, setActive] = useState(0);
  const p = FEATURED[active];
  return (
    <section className="relative overflow-hidden bg-ib-black py-28 md:py-40">
      <div className="container-ib">
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow>Le showroom</Eyebrow>
            <SplitTitle text="Nos stars du moment" className="font-display text-[clamp(2.4rem,6vw,6rem)] font-black uppercase leading-[0.9]" />
          </div>
          <Button href="/catalogue" variant="ghost">
            Tout le catalogue <ArrowRight size={16} />
          </Button>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <ul className="order-2 lg:order-1">
            {FEATURED.map((f, i) => (
              <li key={f.slug}>
                <button
                  onMouseEnter={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className="group flex w-full items-center justify-between border-b border-white/10 py-6 text-left"
                >
                  <span className="flex items-baseline gap-5">
                    <span className={`font-mono text-xs transition-colors ${i === active ? "text-ib-red" : "text-white/30"}`}>0{i + 1}</span>
                    <span
                      className={`font-display text-2xl font-bold uppercase transition-all duration-500 md:text-4xl ${
                        i === active ? "translate-x-2 text-white" : "text-white/35 group-hover:text-white/70"
                      }`}
                    >
                      {f.name}
                    </span>
                  </span>
                  <span className={`text-sm transition-opacity ${i === active ? "opacity-100" : "opacity-0"}`}>{fcfa(f.price)}</span>
                </button>
              </li>
            ))}
          </ul>

          <Link href={`/catalogue/${p.slug}`} data-cursor="Découvrir" className="relative order-1 block aspect-[4/3] overflow-hidden rounded-[32px] lg:order-2">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={p.slug}
                className="absolute inset-0"
                initial={{ clipPath: "inset(0 0 0 100%)", scale: 1.15 }}
                animate={{ clipPath: "inset(0 0 0 0%)", scale: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 1, ease: [0.87, 0, 0.13, 1] }}
              >
                <Image src={photo(p.images[0], 1600)} alt={p.name} fill sizes="(max-width:1024px) 100vw, 60vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 z-10 grid grid-cols-3 gap-px overflow-hidden border-t border-white/10 bg-white/10 backdrop-blur-md">
              {p.specs.slice(0, 3).map((s) => (
                <div key={s.label} className="bg-black/50 p-4 md:p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/50">{s.label}</p>
                  <p className="mt-1 font-display text-lg font-bold md:text-2xl">{s.value}</p>
                </div>
              ))}
            </div>
            {p.badge && (
              <span className="absolute left-6 top-6 z-10 rounded-full bg-ib-red px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em]">{p.badge}</span>
            )}
          </Link>
        </div>
      </div>
    </section>
  );
}
