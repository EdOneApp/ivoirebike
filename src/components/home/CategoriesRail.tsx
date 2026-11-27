"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES, motos } from "@/lib/data";
import { photo } from "@/lib/media";
import { Eyebrow } from "@/components/ui/Reveal";

gsap.registerPlugin(ScrollTrigger);

export default function CategoriesRail() {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const cats = CATEGORIES.filter((c) => c.kind === "moto");

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const el = track.current!;
      const dist = () => el.scrollWidth - window.innerWidth;
      const tween = gsap.to(el, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${dist()}`, scrub: 1, pin: true, invalidateOnRefresh: true },
      });
      gsap.utils.toArray<HTMLElement>(".cr-img").forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -12 },
          { xPercent: 12, ease: "none", scrollTrigger: { trigger: img, containerAnimation: tween, start: "left right", end: "right left", scrub: true } },
        );
      });
      gsap.to(".cr-progress", { scaleX: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${dist()}`, scrub: true } });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="relative overflow-hidden bg-ib-black py-20 md:flex md:h-[100svh] md:items-center md:py-0">
      <div className="pointer-events-none absolute inset-0 speed-stripes opacity-40" />
      <div ref={track} className="relative flex flex-col gap-6 px-5 md:flex-row md:items-center md:gap-8 md:pl-[6vw] md:pr-[10vw]">
        <div className="shrink-0 md:w-[34vw] md:pr-10">
          <Eyebrow>Nos univers</Eyebrow>
          <h2 className="font-display text-[clamp(2.2rem,4.1vw,4.3rem)] font-black uppercase leading-[0.9]">
            Une moto
            <br />
            pour <span className="text-ib-red">chaque</span>
            <br />
            <span className="text-outline">trajectoire</span>
          </h2>
          <p className="mt-6 max-w-sm text-white/60">
            Sportives, scooters, trails, customs... Faites défiler pour découvrir toutes nos familles de motos pour hommes et femmes.
          </p>
        </div>
        {cats.map((c, i) => {
          const n = motos.filter((m) => m.category === c.slug).length;
          return (
            <Link
              key={c.slug}
              href={`/catalogue?categorie=${c.slug}`}
              data-cursor="Explorer"
              className="group relative block h-[60vh] w-full shrink-0 overflow-hidden rounded-[32px] md:h-[72vh] md:w-[38vw] lg:w-[30vw]"
            >
              <div className="cr-img absolute inset-[-12%]">
                <Image src={photo(c.image, 1200)} alt={c.name} fill sizes="(max-width:768px) 100vw, 40vw" className="object-cover transition-transform duration-[1.6s] ease-out-expo group-hover:scale-110" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/10" />
              <div className="absolute inset-0 bg-ib-red/0 mix-blend-multiply transition-colors duration-700 group-hover:bg-ib-red/40" />
              <span className="absolute left-6 top-4 font-display text-[7rem] font-black leading-none text-white/10 transition-colors duration-700 group-hover:text-white/25">
                0{i + 1}
              </span>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-7">
                <div>
                  <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-ib-red">{c.tagline}</p>
                  <h3 className="font-display text-3xl font-black uppercase md:text-4xl">{c.name}</h3>
                  <p className="mt-2 text-sm text-white/60">{n} modèle{n > 1 ? "s" : ""} disponible{n > 1 ? "s" : ""}</p>
                </div>
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/30 transition-all duration-500 group-hover:rotate-45 group-hover:border-ib-red group-hover:bg-ib-red">
                  <ArrowUpRight />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
      <div className="absolute bottom-10 left-[6vw] right-[6vw] hidden h-px bg-white/10 md:block">
        <div className="cr-progress h-full origin-left scale-x-0 bg-ib-red" />
      </div>
    </section>
  );
}
