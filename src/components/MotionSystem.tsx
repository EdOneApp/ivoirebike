"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Waterfall from "./Waterfall";
export default function MotionSystem() {
  const path = usePathname(),
    router = useRouter(),
    [stage, setStage] = useState<"cover" | "reveal" | "idle">("cover"),
    active = useRef(false),
    first = useRef(true),
    timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  function later(fn: () => void, ms: number) {
    const timer = setTimeout(fn, ms);
    timers.current.push(timer);
  }
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (first.current) {
        first.current = false;
        later(
          () => setStage("reveal"),
          matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1500,
        );
        later(() => setStage("idle"), 2400);
      } else if (active.current) {
        setStage("reveal");
        later(() => {
          setStage("idle");
          active.current = false;
        }, 850);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [path]);
  useEffect(() => {
    const timerList = timers.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)"),
      fine = matchMedia("(pointer:fine)");
    let raf = 0;
    const navigate = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        e.shiftKey ||
        reduced.matches
      )
        return;
      const link = (e.target as HTMLElement)?.closest("a");
      if (!link || link.target || link.download || !link.href) return;
      const url = new URL(link.href);
      if (
        url.origin !== location.origin ||
        url.hash ||
        url.pathname === location.pathname
      )
        return;
      e.preventDefault();
      if (active.current) return;
      timers.current.forEach(clearTimeout);
      timers.current.length = 0;
      active.current = true;
      setStage("cover");
      later(() => router.push(url.pathname + url.search), 480);
      later(() => {
        if (active.current) {
          setStage("reveal");
          later(() => {
            setStage("idle");
            active.current = false;
          }, 850);
        }
      }, 3000);
    };
    const pointer = (e: PointerEvent) => {
      if (reduced.matches || !fine.matches || raf) return;
      const x = e.clientX / innerWidth - 0.5,
        y = e.clientY / innerHeight - 0.5;
      raf = requestAnimationFrame(() => {
        document.documentElement.style.setProperty("--mx", String(x));
        document.documentElement.style.setProperty("--my", String(y));
        raf = 0;
      });
    };
    document.addEventListener("click", navigate, true);
    document.addEventListener("pointermove", pointer, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      timerList.forEach(clearTimeout);
      document.removeEventListener("click", navigate, true);
      document.removeEventListener("pointermove", pointer);
    };
  }, [router]);
  return (
    <div className={`liquid-loader liquid-${stage}`} aria-hidden="true">
      <Waterfall running={stage !== "idle"} />
      <div className="liquid-brand">
        <span>
          IVOIRE<span>BIKE.</span>
        </span>
        <small>LA LIBERTÉ A DU CARACTÈRE</small>
        <i />
      </div>
    </div>
  );
}
