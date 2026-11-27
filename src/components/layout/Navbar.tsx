"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Phone, ShoppingBag, ArrowUpRight } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { BRAND, CATEGORIES } from "@/lib/data";
import { useQuote } from "@/lib/store";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/catalogue", label: "Motos" },
  { href: "/equipements", label: "Équipements" },
  { href: "/categories", label: "Catégories" },
  { href: "/services", label: "Atelier & Services" },
  { href: "/points-de-vente", label: "Points de vente" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const items = useQuote((s) => s.items);
  const setQuoteOpen = useQuote((s) => s.setOpen);
  const [mounted, setMounted] = useState(false);
  const count = items.reduce((a, i) => a + i.qty, 0);

  useEffect(() => setMounted(true), []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    let last = 0;
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 300 && y > last);
      last = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-out-expo",
          hidden && !open ? "-translate-y-full" : "translate-y-0",
        )}
      >
        <div
          className={cn(
            "container-ib flex items-center justify-between transition-all duration-500",
            scrolled ? "py-3" : "py-5 md:py-7",
          )}
        >
          <div
            className={cn(
              "absolute inset-0 -z-10 transition-opacity duration-500",
              scrolled && !open ? "opacity-100" : "opacity-0",
            )}
            style={{ background: "linear-gradient(180deg, rgba(7,7,7,0.92), rgba(7,7,7,0.6))", backdropFilter: "blur(14px)" }}
          />
          <Link href="/" className="relative z-10 block w-[150px] md:w-[190px]" aria-label="Accueil Ivoire Bike">
            <Logo variant="horizontal-white" className="w-full" />
          </Link>

          <nav className="hidden items-center gap-1 xl:flex">
            {LINKS.slice(1, 6).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "group relative px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.16em] transition-colors",
                  pathname.startsWith(l.href) ? "text-white" : "text-white/60 hover:text-white",
                )}
              >
                {l.label}
                <span
                  className={cn(
                    "absolute inset-x-4 -bottom-0.5 h-[2px] origin-left bg-ib-red transition-transform duration-500 ease-out-expo",
                    pathname.startsWith(l.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                  )}
                />
              </Link>
            ))}
          </nav>

          <div className="relative z-10 flex items-center gap-2 md:gap-3">
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="hidden items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-[12px] font-semibold tracking-wider text-white/80 transition hover:border-ib-red hover:text-white lg:flex"
            >
              <Phone size={14} className="text-ib-red" /> {BRAND.phone}
            </a>
            <button
              onClick={() => setQuoteOpen(true)}
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/15 transition hover:border-ib-red"
              aria-label="Ma sélection"
            >
              <ShoppingBag size={17} />
              {mounted && count > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-ib-red px-1 text-[10px] font-bold">
                  {count}
                </span>
              )}
            </button>
            <button
              onClick={() => setOpen((o) => !o)}
              className="group flex h-11 items-center gap-3 rounded-full bg-white pl-5 pr-4 text-[12px] font-bold uppercase tracking-[0.18em] text-ib-black transition hover:bg-ib-red hover:text-white"
              aria-label="Menu"
              aria-expanded={open}
            >
              <span className="hidden sm:inline">{open ? "Fermer" : "Menu"}</span>
              <span className="relative block h-3 w-5">
                <span className={cn("absolute left-0 top-0 h-[2px] w-full bg-current transition-all duration-500", open && "top-1/2 rotate-45")} />
                <span className={cn("absolute bottom-0 left-0 h-[2px] w-3/4 bg-current transition-all duration-500", open && "bottom-auto top-1/2 w-full -rotate-45")} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 overflow-y-auto bg-ib-black"
            initial={{ clipPath: "circle(0% at calc(100% - 70px) 50px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 70px) 50px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 70px) 50px)" }}
            transition={{ duration: 0.9, ease: [0.87, 0, 0.13, 1] }}
          >
            <div className="pointer-events-none absolute inset-0 bg-[url(/media/gen/speed-tunnel.jpg)] bg-cover bg-center opacity-20" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ib-black via-ib-black/70 to-transparent" />
            <div className="container-ib relative grid min-h-full gap-12 pb-16 pt-32 lg:grid-cols-[1.4fr_1fr]">
              <ul className="flex flex-col">
                {LINKS.map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ y: 80, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.25 + i * 0.06, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden border-b border-white/10"
                  >
                    <Link href={l.href} className="group flex items-center justify-between py-3 md:py-4">
                      <span className="flex items-baseline gap-5">
                        <span className="font-mono text-xs text-ib-red">0{i + 1}</span>
                        <span className="font-display text-[clamp(2rem,6vw,4.6rem)] font-bold uppercase leading-none tracking-tight transition-all duration-500 group-hover:translate-x-4 group-hover:text-ib-red">
                          {l.label}
                        </span>
                      </span>
                      <ArrowUpRight className="opacity-0 transition-all duration-500 group-hover:rotate-45 group-hover:opacity-100" size={36} />
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 1 }}
                className="flex flex-col justify-end gap-10"
              >
                <div>
                  <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.3em] text-white/40">Catégories</p>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map((c) => (
                      <Link
                        key={c.slug}
                        href={c.kind === "moto" ? `/catalogue?categorie=${c.slug}` : `/equipements?categorie=${c.slug}`}
                        className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/80 transition hover:border-ib-red hover:bg-ib-red hover:text-white"
                      >
                        {c.name}
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="space-y-2 text-white/70">
                  <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.3em] text-white/40">Nous joindre</p>
                  <a href={`tel:${BRAND.phoneRaw}`} className="block font-display text-2xl text-white hover:text-ib-red">
                    {BRAND.phone}
                  </a>
                  <p>{BRAND.city}</p>
                  <p>{BRAND.hours}</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
