"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { photo, PH } from "@/lib/media";
import { cn } from "@/lib/utils";

const PANELS = [
  {
    key: "homme",
    title: "Pour lui",
    sub: "Sportives, trails, cruisers : puissance et caractère.",
    img: PH.redSuit,
    href: "/catalogue?genre=homme",
  },
  {
    key: "femme",
    title: "Pour elle",
    sub: "Selles basses, poids plume, style affirmé. Pensées pour les motardes.",
    img: PH.womanRide,
    href: "/catalogue?genre=femme",
  },
];

export default function ForHimForHer() {
  const [hover, setHover] = useState<number | null>(null);
  return (
    <section className="bg-ib-black px-3 pb-3 md:px-5">
      <div className="flex h-[140vh] flex-col gap-3 md:h-[88vh] md:flex-row">
        {PANELS.map((p, i) => (
          <Link
            key={p.key}
            href={p.href}
            data-cursor="Voir"
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            className={cn(
              "group relative flex-1 overflow-hidden rounded-[32px] transition-[flex-grow] duration-[1.1s] ease-out-expo",
              hover === i && "md:flex-[1.7]",
            )}
          >
            <Image src={photo(p.img, 1600)} alt={p.title} fill sizes="(max-width:768px) 100vw, 60vw" className="object-cover transition-transform duration-[1.6s] ease-out-expo group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
            <div className="absolute inset-0 bg-[url(/media/gen/red-streaks.png)] bg-cover opacity-0 mix-blend-screen transition-opacity duration-700 group-hover:opacity-60" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-8 md:p-12">
              <div>
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.35em] text-ib-red">Collection {p.key}</p>
                <h3 className="font-display text-[clamp(2.6rem,6vw,6.5rem)] font-black uppercase leading-[0.85]">{p.title}</h3>
                <p className="mt-4 max-w-sm text-white/70">{p.sub}</p>
              </div>
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white text-ib-black transition-all duration-500 group-hover:rotate-45 group-hover:bg-ib-red group-hover:text-white">
                <ArrowUpRight />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
