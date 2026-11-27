"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { photo } from "@/lib/media";

export default function PageHeader({ eyebrow, title, accent, text, image, videoSrc }: { eyebrow: string; title: string; accent?: string; text?: string; image: string; videoSrc?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const o = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  return (
    <section ref={ref} className="relative flex h-[78svh] min-h-[560px] items-end overflow-hidden">
      <motion.div className="absolute inset-0" style={{ y }}>
        {videoSrc ? (
          <video src={videoSrc} poster={photo(image, 1600)} autoPlay muted loop playsInline className="h-full w-full object-cover" />
        ) : (
          <Image src={photo(image, 2000)} alt="" fill priority sizes="100vw" className="object-cover" />
        )}
      </motion.div>
      <div className="absolute inset-0 bg-black/55" />
      <div className="absolute inset-0 bg-gradient-to-t from-ib-black via-ib-black/30 to-black/40" />
      <div className="absolute inset-0 bg-[url(/media/gen/red-streaks.png)] bg-cover bg-center opacity-30 mix-blend-screen" />
      <motion.div style={{ opacity: o }} className="container-ib relative pb-16 md:pb-24">
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.35em] text-ib-red"
        >
          <span className="h-px w-10 bg-ib-red" /> {eyebrow}
        </motion.p>
        <h1 className="font-display text-[clamp(2.8rem,8.5vw,9rem)] font-black uppercase leading-[0.86] tracking-tight">
          <span className="block overflow-hidden">
            <motion.span className="block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: 0.5, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}>
              {title}
            </motion.span>
          </span>
          {accent && (
            <span className="block overflow-hidden">
              <motion.span className="block text-ib-red" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: 0.62, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}>
                {accent}
              </motion.span>
            </span>
          )}
        </h1>
        {text && (
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.9 }} className="mt-6 max-w-xl text-lg text-white/70">
            {text}
          </motion.p>
        )}
      </motion.div>
    </section>
  );
}
