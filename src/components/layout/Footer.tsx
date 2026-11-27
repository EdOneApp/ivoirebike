/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, Clock, Mail } from "lucide-react";
import Logo from "@/components/ui/Logo";
import Marquee from "@/components/ui/Marquee";
import { BRAND, CATEGORIES, waLink } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ib-black pt-24">
      <div className="pointer-events-none absolute inset-0 bg-[url(/media/gen/red-smoke.jpg)] bg-cover bg-bottom opacity-25" />
      <div className="container-ib relative">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <Logo variant="white" className="mb-8 w-44" />
            <p className="max-w-xs text-white/60">
              Le spécialiste de la moto en Côte d&apos;Ivoire : vente de motos neuves, équipements, atelier de réparation, intervention à domicile et
              entretien.
            </p>
            <a
              href={waLink("Bonjour Ivoire Bike !")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-ib-red px-6 py-3 text-xs font-bold uppercase tracking-[0.2em]"
            >
              WhatsApp <ArrowUpRight size={14} />
            </a>
          </div>
          <div>
            <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.3em] text-white/40">Motos</p>
            <ul className="space-y-3">
              {CATEGORIES.filter((c) => c.kind === "moto").map((c) => (
                <li key={c.slug}>
                  <Link href={`/catalogue?categorie=${c.slug}`} className="text-white/75 transition hover:text-ib-red">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.3em] text-white/40">Ivoire Bike</p>
            <ul className="space-y-3">
              {[
                ["/equipements", "Équipements"],
                ["/services", "Atelier & réparation"],
                ["/services#entretien", "Formules d'entretien"],
                ["/points-de-vente", "Points de vente"],
                ["/contact", "Contact & essais"],
              ].map(([h, l]) => (
                <li key={h}>
                  <Link href={h} className="text-white/75 transition hover:text-ib-red">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4 text-white/75">
            <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.3em] text-white/40">Contact</p>
            <a href={`tel:${BRAND.phoneRaw}`} className="flex items-center gap-3 hover:text-white">
              <Phone size={16} className="text-ib-red" /> {BRAND.phone}
            </a>
            <a href={BRAND.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white">
              <MapPin size={16} className="text-ib-red" /> {BRAND.city}
            </a>
            <p className="flex items-center gap-3">
              <Clock size={16} className="text-ib-red" /> {BRAND.hours}
            </p>
            <a href={`mailto:${BRAND.email}`} className="flex items-center gap-3 hover:text-white">
              <Mail size={16} className="text-ib-red" /> {BRAND.email}
            </a>
          </div>
        </div>
      </div>

      <Marquee className="relative mt-24 select-none py-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <span key={i} className="flex items-center gap-10 pr-10 font-display text-[clamp(4rem,13vw,13rem)] font-black uppercase leading-none">
            <span className="text-outline">Ivoire</span>
            <span className="text-ib-red">Bike</span>
            <img src="/brand/logo-icon-white.svg" alt="" className="h-[0.7em] w-auto opacity-90" />
          </span>
        ))}
      </Marquee>

      <div className="container-ib relative flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 text-xs text-white/40 md:flex-row">
        <p>© {new Date().getFullYear()} Ivoire Bike — Tous droits réservés.</p>
        <p>
          Photos : <a className="underline hover:text-white" href="https://unsplash.com/license" target="_blank" rel="noreferrer">Unsplash</a> · Vidéos :{" "}
          <a className="underline hover:text-white" href="https://www.pexels.com/license/" target="_blank" rel="noreferrer">Pexels</a>
        </p>
      </div>
    </footer>
  );
}
