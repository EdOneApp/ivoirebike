"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { gearItems, fcfa } from "@/lib/data";
import { photo } from "@/lib/media";
import { Eyebrow, SplitTitle } from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";

export default function GearTeaser() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [120, -120]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-60, 160]);
  const y3 = useTransform(scrollYProgress, [0, 1], [200, -200]);
  const items = gearItems.slice(0, 6);
  const cols = [items.slice(0, 2), items.slice(2, 4), items.slice(4, 6)];
  const ys = [y1, y2, y3];

  return (
    <section ref={ref} className="relative overflow-hidden bg-ib-black py-28 md:py-40">
      <div className="container-ib grid gap-16 lg:grid-cols-[0.9fr_1.4fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Eyebrow>Équipements</Eyebrow>
          <SplitTitle text="Protégé. Stylé. Prêt." className="font-display text-[clamp(2.4rem,5vw,5rem)] font-black uppercase leading-[0.92]" />
          <p className="mt-6 max-w-md text-white/60">
            Casques homologués ECE 22.06, blousons ventilés adaptés au climat ivoirien, gants, bottes et accessoires : tout l&apos;équipement pour rouler en sécurité.
          </p>
          <div className="mt-10">
            <Button href="/equipements">Voir les équipements</Button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {cols.map((col, ci) => (
            <motion.div key={ci} style={{ y: ys[ci] }} className={`flex flex-col gap-4 ${ci === 2 ? "hidden md:flex" : ""}`}>
              {col.map((g) => (
                <Link key={g.slug} href={`/catalogue/${g.slug}`} data-cursor="Voir" className="group relative block aspect-[3/4] overflow-hidden rounded-3xl">
                  <Image src={photo(g.images[0], 700)} alt={g.name} fill sizes="(max-width:768px) 50vw, 20vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="text-sm font-semibold leading-tight">{g.name}</p>
                    <p className="mt-1 text-sm text-ib-red">{fcfa(g.price)}</p>
                  </div>
                </Link>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
