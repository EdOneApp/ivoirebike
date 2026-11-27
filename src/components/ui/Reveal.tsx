"use client";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({ children, delay = 0, y = 40, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Titre révélé mot par mot avec masque */
export function SplitTitle({ text, className, delay = 0, as: Tag = "h2" }: { text: string; className?: string; delay?: number; as?: "h1" | "h2" | "h3" }) {
  const words = text.split(" ");
  return (
    <Tag className={className}>
      {words.map((w, i) =>
        w === "|" ? (
          <br key={i} />
        ) : (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", rotate: 6 }}
            whileInView={{ y: "0%", rotate: 0 }}
            viewport={{ once: true, margin: "-5% 0px" }}
            transition={{ duration: 1.1, delay: delay + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
          >
            {w === "|" ? <br /> : w}
            {i < words.length - 1 && " "}
          </motion.span>
        </span>
        ),
      )}
    </Tag>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.35em] text-ib-red ${className}`}>
      <span className="h-px w-10 bg-ib-red" />
      {children}
    </div>
  );
}
