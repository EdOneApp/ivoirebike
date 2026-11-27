"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Wrench, Truck, ShieldCheck } from "lucide-react";
import { SERVICES } from "@/lib/data";
import { photo } from "@/lib/media";
import { Eyebrow, SplitTitle } from "@/components/ui/Reveal";

const ICONS = [Wrench, Truck, ShieldCheck];

export default function ServicesTeaser() {
  return (
    <section className="relative overflow-hidden bg-ib-ink py-28 md:py-40">
      <video
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.12]"
        src="/media/motion/speed-lines-loop-1080p.mp4"
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="container-ib relative">
        <div className="mb-20 grid gap-10 lg:grid-cols-2 lg:items-end">
          <div>
            <Eyebrow>Atelier Ivoire Bike</Eyebrow>
            <SplitTitle text="On s'occupe de tout, | même chez vous" className="font-display text-[clamp(2.2rem,5vw,5rem)] font-black uppercase leading-[0.92]" />
          </div>
          <div className="flex items-center gap-6 lg:justify-end">
            <video src="/media/motion/wheel-spin-loop.mp4" autoPlay muted loop playsInline className="h-28 w-28 rounded-full object-cover md:h-36 md:w-36" />
            <p className="max-w-xs text-white/60">Réparation toutes marques en atelier, unité mobile à domicile et formules d&apos;entretien sur mesure.</p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[i];
            return (
              <motion.div
                key={s.slug}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link href={`/services#${s.slug}`} data-cursor="Réserver" className="group relative block h-[520px] overflow-hidden rounded-[28px] border border-white/10">
                  <Image src={photo(s.image, 1000)} alt={s.title} fill sizes="(max-width:1024px) 100vw, 33vw" className="object-cover grayscale transition-all duration-[1.2s] ease-out-expo group-hover:scale-110 group-hover:grayscale-0" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/10" />
                  <div className="absolute inset-0 flex flex-col justify-between p-8">
                    <div className="flex items-center justify-between">
                      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ib-red">
                        <Icon />
                      </span>
                      <span className="font-mono text-xs text-white/50">0{i + 1}</span>
                    </div>
                    <div>
                      <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-ib-red">{s.kicker}</p>
                      <h3 className="font-display text-3xl font-black uppercase leading-none">{s.title}</h3>
                      <p className="mt-4 text-white/65">{s.text}</p>
                      <div className="mt-6 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em]">
                        En savoir plus <ArrowUpRight size={16} className="transition-transform group-hover:rotate-45" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
