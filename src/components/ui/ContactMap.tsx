"use client";
import dynamic from "next/dynamic";
const StoreMap = dynamic(() => import("./StoreMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center bg-white/5 text-white/60">
      Chargement de la carte…
    </div>
  ),
});
export default function ContactMap() {
  return <StoreMap activeId="showroom" onlyMain />;
}
