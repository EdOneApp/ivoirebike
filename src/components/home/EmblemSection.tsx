"use client";
import dynamic from "next/dynamic";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Eyebrow } from "@/components/ui/Reveal";

const Emblem3D = dynamic(() => import("@/components/three/Emblem3D"), { ssr: false });

export default function EmblemSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "200px 0px" });
  return (
    <section ref={ref} className="relative overflow-hidden bg-ib-black py-24">
      <div className="pointer-events-none absolute inset-0 bg-[url(/media/gen/light-trails.jpg)] bg-cover bg-center opacity-30" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ib-black via-transparent to-ib-black" />
      <div className="container-ib relative grid items-center gap-10 lg:grid-cols-2">
        <div>
          <Eyebrow>L&apos;esprit Ivoire Bike</Eyebrow>
          <h2 className="font-display text-[clamp(2.4rem,5vw,5rem)] font-black uppercase leading-[0.92]">
            Plus qu&apos;un <span className="text-ib-red">logo</span>,<br /> une passion
          </h2>
          <p className="mt-6 max-w-md text-white/60">
            Le pilote penché, les traînées rouges de la vitesse : notre emblème raconte ce que nous vivons chaque jour. Bougez la souris pour le faire tourner.
          </p>
        </div>
        <div className="relative h-[420px] md:h-[560px]" data-cursor="Tourner">
          {inView && <Emblem3D />}
        </div>
      </div>
    </section>
  );
}
