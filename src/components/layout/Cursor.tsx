"use client";
import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [hover, setHover] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");
    const pos = { x: innerWidth / 2, y: innerHeight / 2 };
    const ringPos = { ...pos };
    let raf = 0;
    const move = (e: PointerEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      const t = e.target as HTMLElement;
      const el = t.closest<HTMLElement>("[data-cursor]");
      setLabel(el?.dataset.cursor || null);
      setHover(!!t.closest("a,button,[role=button],input,select,textarea,label"));
    };
    const loop = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.18;
      ringPos.y += (pos.y - ringPos.y) * 0.18;
      if (dot.current) dot.current.style.transform = `translate3d(${pos.x}px,${pos.y}px,0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${ringPos.x}px,${ringPos.y}px,0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  if (!enabled) return null;
  const big = !!label;
  return (
    <>
      <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference">
        <div className="-translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-white" />
      </div>
      <div ref={ring} className="pointer-events-none fixed left-0 top-0 z-[99]">
        <div
          className="-translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border transition-all duration-300 ease-out"
          style={{
            width: big ? 96 : hover ? 56 : 34,
            height: big ? 96 : hover ? 56 : 34,
            borderColor: big || hover ? "rgba(225,6,0,0.9)" : "rgba(255,255,255,0.35)",
            background: big ? "rgba(225,6,0,0.92)" : hover ? "rgba(225,6,0,0.12)" : "transparent",
          }}
        >
          {big && <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white">{label}</span>}
        </div>
      </div>
    </>
  );
}
