"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Play } from "lucide-react";
import Button from "@/components/ui/Button";
import Magnetic from "@/components/ui/Magnetic";
import { BRAND } from "@/lib/data";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-[url(/media/gen/speed-tunnel.jpg)] bg-cover bg-center opacity-40" />,
});

const LINE1 = ["LA", "ROUTE"];
const LINE2 = ["VOUS", "APPARTIENT"];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [ready, setReady] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => (progress.current = v));
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  useEffect(() => {
    const go = () => setReady(true);
    if (sessionStorage.getItem("ib-loaded")) {
      const t = setTimeout(go, 500);
      return () => clearTimeout(t);
    }
    window.addEventListener("ib:loaded", go);
    return () => window.removeEventListener("ib:loaded", go);
  }, []);

  return (
    <section ref={ref} className="relative h-[180vh]">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        <motion.div className="absolute inset-0" style={{ scale }}>
          <HeroScene progress={progress} />
        </motion.div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ib-black to-transparent" />

        <motion.div style={{ y: textY, opacity: textOpacity }} className="container-ib relative z-10 flex h-full flex-col justify-center pt-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={ready ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.35em] text-white/70"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ib-red opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ib-red" />
            </span>
            Concessionnaire moto · Abidjan
          </motion.div>

          <h1 className="font-display font-black uppercase leading-[0.88] tracking-tight">
            <span className="block overflow-hidden text-[clamp(3rem,10vw,10.5rem)]">
              {LINE1.map((w, wi) => (
                <span key={wi} className="inline-block whitespace-nowrap">
                  {w.split("").map((c, i) => (
                    <motion.span
                      key={i}
                      className="inline-block"
                      initial={{ y: "110%" }}
                      animate={ready ? { y: "0%" } : {}}
                      transition={{ duration: 1.2, delay: 0.25 + (wi * 3 + i) * 0.04, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {c}
                    </motion.span>
                  ))}
                  {wi === 0 && "\u00a0"}
                </span>
              ))}
            </span>
            <span className="block overflow-hidden text-[clamp(2.2rem,6.2vw,6.6rem)]">
              {LINE2.map((w, wi) => (
                <span key={wi} className={`inline-block whitespace-nowrap ${wi === 1 ? "text-ib-red" : "text-outline"}`}>
                  {w.split("").map((c, i) => (
                    <motion.span
                      key={i}
                      className="inline-block"
                      initial={{ y: "110%" }}
                      animate={ready ? { y: "0%" } : {}}
                      transition={{ duration: 1.2, delay: 0.5 + (wi * 5 + i) * 0.03, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {c}
                    </motion.span>
                  ))}
                  {wi === 0 && "\u00a0"}
                </span>
              ))}
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 1.1 }}
            className="mt-8 max-w-md text-base text-white/70 md:text-lg"
          >
            Motos neuves pour lui et pour elle, équipements certifiés, atelier expert et réparation à domicile. Bienvenue chez Ivoire Bike.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 1.3 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <Button href="/catalogue">Explorer les motos</Button>
            </Magnetic>
            <Magnetic>
              <Button href="/services" variant="ghost">
                <Play size={14} className="fill-current" /> Atelier & services
              </Button>
            </Magnetic>
          </motion.div>
        </motion.div>

        {/* HUD */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : {}}
          transition={{ delay: 1.6, duration: 1 }}
          className="pointer-events-none absolute bottom-8 left-0 right-0 z-10"
        >
          <div className="container-ib flex items-end justify-between">
            <div className="hidden gap-10 font-mono text-[11px] uppercase tracking-[0.25em] text-white/50 md:flex">
              <div>
                <p className="text-white">+30</p>
                <p>Modèles</p>
              </div>
              <div>
                <p className="text-white">2h</p>
                <p>Dépannage</p>
              </div>
              <div>
                <p className="text-white">{BRAND.phone}</p>
                <p>Ligne directe</p>
              </div>
            </div>
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-white/60">
              Défiler
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20">
                <ArrowDown size={14} className="animate-bounce" />
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
