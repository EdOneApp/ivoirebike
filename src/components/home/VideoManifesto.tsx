"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { video, photo, PH } from "@/lib/media";

gsap.registerPlugin(ScrollTrigger);

const TEXT =
  "Chez Ivoire Bike, chaque moto est une promesse : celle de la liberté, de la vitesse maîtrisée et du style. Nous sélectionnons les meilleures machines, nous les entretenons comme les nôtres et nous roulons à vos côtés, partout en Côte d'Ivoire.";

export default function VideoManifesto() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top top", end: "+=220%", scrub: 1, pin: true, anticipatePin: 1 },
      });
      tl.fromTo(".vm-frame", { clipPath: "inset(22% 30% 22% 30% round 32px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", duration: 1 })
        .fromTo(".vm-video", { scale: 1.4 }, { scale: 1, ease: "none", duration: 1 }, 0)
        .fromTo(".vm-title", { opacity: 1, scale: 1 }, { opacity: 0, scale: 0.8, duration: 0.4 }, 0)
        .fromTo(".vm-text", { opacity: 0 }, { opacity: 1, duration: 0.15 }, 0.55)
        .fromTo(".vm-word", { opacity: 0.12 }, { opacity: 1, stagger: 0.03, duration: 0.2 }, 0.7);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative h-[100svh] overflow-hidden bg-ib-black">
      <div className="vm-title pointer-events-none absolute inset-0 z-20 flex mix-blend-difference items-center justify-center">
        <p className="text-center font-display text-[clamp(2.5rem,9vw,9rem)] font-black uppercase leading-none tracking-tight">
          Nés pour <span className="text-outline">rouler</span>
        </p>
      </div>
      <div className="vm-frame absolute inset-0 z-10 overflow-hidden">
        <video
          className="vm-video h-full w-full object-cover"
          src={video("pov")}
          poster={photo(PH.nightStreet, 1600)}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-[url(/media/gen/red-streaks.png)] bg-cover bg-center opacity-40 mix-blend-screen" />
        <div className="container-ib absolute inset-0 flex items-center">
          <p className="vm-text max-w-5xl font-display text-[clamp(1.5rem,3.6vw,3.4rem)] font-bold leading-[1.15]">
            {TEXT.split(" ").map((w, i) => (
              <span key={i} className={`vm-word ${["liberté,", "vitesse", "style.", "Ivoire"].includes(w) ? "text-ib-red" : ""}`}>
                {w}{" "}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
