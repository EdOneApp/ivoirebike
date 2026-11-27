"use client";
import dynamic from "next/dynamic";
import { MapPin } from "lucide-react";
import { STORES, BRAND } from "@/lib/data";
import { Eyebrow, SplitTitle } from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";

const StoreMap = dynamic(() => import("@/components/ui/StoreMap"), { ssr: false, loading: () => <div className="h-full w-full animate-pulse bg-white/5" /> });

export default function StoresTeaser() {
  return (
    <section className="relative bg-ib-black py-28 md:py-36">
      <div className="container-ib grid gap-12 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <Eyebrow>Points de vente</Eyebrow>
          <SplitTitle text="Toujours près de vous" className="font-display text-[clamp(2.4rem,5vw,5rem)] font-black uppercase leading-[0.92]" />
          <ul className="mt-10 space-y-3">
            {STORES.slice(0, 4).map((s) => (
              <li key={s.id} className="flex items-start gap-4 rounded-2xl border border-white/10 p-4">
                <MapPin className="mt-1 shrink-0 text-ib-red" size={18} />
                <div>
                  <p className="font-semibold">{s.name}</p>
                  <p className="text-sm text-white/50">{s.address}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/points-de-vente">Voir la carte</Button>
            <Button href={BRAND.mapsUrl} external variant="ghost">
              Google Maps
            </Button>
          </div>
        </div>
        <div className="relative h-[460px] overflow-hidden rounded-[32px] border border-white/10 md:h-[620px]">
          <StoreMap />
        </div>
      </div>
    </section>
  );
}
