"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { STORES } from "@/lib/data";
import { cn } from "@/lib/utils";

const StoreMap = dynamic(() => import("@/components/ui/StoreMap"), { ssr: false, loading: () => <div className="h-full w-full animate-pulse bg-white/5" /> });

export default function StoresView() {
  const [active, setActive] = useState<string>("showroom");
  return (
    <section className="container-ib grid gap-6 py-16 lg:grid-cols-[420px_1fr]">
      <ul className="order-2 space-y-3 lg:order-1 lg:max-h-[720px] lg:overflow-y-auto lg:pr-2" data-lenis-prevent>
        {STORES.map((s) => (
          <li key={s.id}>
            <button
              onClick={() => setActive(s.id)}
              className={cn(
                "w-full rounded-[24px] border p-6 text-left transition",
                active === s.id ? "border-ib-red bg-ib-red/10" : "border-white/10 hover:border-white/30",
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <p className="font-display text-lg font-bold">{s.name}</p>
                {s.main && <span className="rounded-full bg-ib-red px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest">Siège</span>}
              </div>
              <p className="mt-3 flex items-center gap-2 text-sm text-white/60">
                <MapPin size={14} className="text-ib-red" /> {s.address}
              </p>
              <p className="mt-1 flex items-center gap-2 text-sm text-white/60">
                <Clock size={14} className="text-ib-red" /> {s.hours}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {s.services.map((x) => (
                  <span key={x} className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/70">
                    {x}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex gap-2">
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-ib-black hover:bg-ib-red hover:text-white"
                >
                  <Navigation size={13} /> Itinéraire
                </a>
                <a href={`tel:${s.phone.replace(/\s/g, "")}`} onClick={(e) => e.stopPropagation()} className="flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-wider hover:border-ib-red">
                  <Phone size={13} /> Appeler
                </a>
              </div>
            </button>
          </li>
        ))}
      </ul>
      <div className="order-1 h-[480px] overflow-hidden rounded-[32px] border border-white/10 lg:order-2 lg:sticky lg:top-24 lg:h-[720px]">
        <StoreMap activeId={active} onSelect={setActive} />
      </div>
    </section>
  );
}
