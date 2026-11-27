"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "@/components/ui/Logo";

export default function Loader() {
  const [show, setShow] = useState(true);
  const [p, setP] = useState(0);

  useEffect(() => {
    if (sessionStorage.getItem("ib-loaded")) {
      setShow(false);
      return;
    }
    document.documentElement.style.overflow = "hidden";
    let v = 0;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 2600);
      const eased = 1 - Math.pow(1 - t, 3);
      v = Math.round(eased * 100);
      setP(v);
      if (t < 1) raf = requestAnimationFrame(tick);
      else
        setTimeout(() => {
          setShow(false);
          sessionStorage.setItem("ib-loaded", "1");
          document.documentElement.style.overflow = "";
          window.dispatchEvent(new Event("ib:loaded"));
        }, 350);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-ib-black"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 1.1, ease: [0.87, 0, 0.13, 1] }}
        >
          {/* speed lines */}
          <div className="absolute inset-0 opacity-60">
            {Array.from({ length: 18 }).map((_, i) => (
              <motion.span
                key={i}
                className="absolute h-px bg-gradient-to-r from-transparent via-ib-red to-transparent"
                style={{ top: `${(i * 37) % 100}%`, width: `${20 + ((i * 13) % 40)}%` }}
                initial={{ x: "110vw" }}
                animate={{ x: "-60vw" }}
                transition={{ duration: 0.9 + (i % 5) * 0.25, repeat: Infinity, delay: (i % 7) * 0.12, ease: "linear" }}
              />
            ))}
          </div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(225,6,0,0.18),transparent_60%)]" />

          <div className="relative flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.85, filter: "blur(12px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-[min(62vw,340px)]"
            >
              <Logo variant="white" className="w-full" animated />
              <motion.div
                className="pointer-events-none absolute inset-0 overflow-hidden"
                style={{ maskImage: "url(/brand/logo-ivoire-bike-mono-white.svg)", WebkitMaskImage: "url(/brand/logo-ivoire-bike-mono-white.svg)", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat" }}
              >
                <div className="absolute inset-y-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-white/70 to-transparent" />
              </motion.div>
            </motion.div>

            <div className="mt-10 w-[min(70vw,360px)]">
              <div className="mb-3 flex items-end justify-between font-mono text-[11px] uppercase tracking-[0.3em] text-ib-smoke">
                <span>Démarrage moteur</span>
                <span className="font-display text-3xl tabular-nums tracking-normal text-white">
                  {String(p).padStart(3, "0")}
                  <span className="text-ib-red">%</span>
                </span>
              </div>
              <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                <div className="absolute inset-y-0 left-0 bg-ib-red red-glow" style={{ width: `${p}%` }} />
              </div>
              <div className="mt-3 flex justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
                <span>0</span>
                <span>RPM ×1000</span>
                <span>14</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
