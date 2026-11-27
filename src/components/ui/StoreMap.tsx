"use client";
import { useEffect, useRef, useState } from "react";
import type { Map as LMap, Marker } from "leaflet";
import "leaflet/dist/leaflet.css";
import { STORES, BRAND, type Store } from "@/lib/data";
export default function StoreMap({
  activeId,
  onSelect,
  zoom = 12,
  className,
  onlyMain = false,
}: {
  activeId?: string;
  onSelect?: (id: string) => void;
  zoom?: number;
  className?: string;
  onlyMain?: boolean;
}) {
  const el = useRef<HTMLDivElement>(null),
    map = useRef<LMap | null>(null),
    markers = useRef<Record<string, Marker>>({}),
    selected = useRef(activeId),
    callback = useRef(onSelect);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    selected.current = activeId;
    callback.current = onSelect;
    if (!activeId || !map.current) return;
    const s = STORES.find((s) => s.id === activeId);
    if (!s) return;
    map.current.flyTo([s.lat, s.lng], 15, {
      duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1,
    });
    markers.current[activeId]?.openPopup();
  }, [activeId, onSelect]);
  useEffect(() => {
    let cancelled = false,
      resize: ResizeObserver | undefined;
    const list = onlyMain ? STORES.filter((s) => s.main) : STORES;
    import("leaflet")
      .then(({ default: L }) => {
        if (cancelled || !el.current || map.current) return;
        const m = L.map(el.current, {
          zoomControl: true,
          scrollWheelZoom: false,
          attributionControl: true,
        }).setView([BRAND.hq.lat, BRAND.hq.lng], zoom);
        map.current = m;
        let errors = 0;
        L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution:
            '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
          maxZoom: 19,
          className: "ib-base-tiles",
        })
          .addTo(m)
          .on("tileerror", () => {
            if (++errors >= 3 && !cancelled) setFailed(true);
          })
          .on("tileload", () => {
            if (!cancelled) setFailed(false);
          });
        const icon = (s: Store) =>
          L.divIcon({
            className: "",
            html: `<div class="ib-marker" style="width:${s.main ? 26 : 18}px;height:${s.main ? 26 : 18}px"><span></span><div style="position:absolute;inset:3px;border-radius:9999px;background:#e10600;border:3px solid #fff"></div></div>`,
            iconSize: [s.main ? 26 : 18, s.main ? 26 : 18],
            iconAnchor: [s.main ? 13 : 9, s.main ? 13 : 9],
          });
        list.forEach((s) => {
          const popup = document.createElement("div");
          const title = document.createElement("strong");
          title.textContent = s.name + (s.main ? "" : " · Exemple");
          const address = document.createElement("p");
          address.textContent = s.address;
          const route = document.createElement("a");
          route.textContent = "Itinéraire Google Maps";
          route.href = `https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}`;
          route.target = "_blank";
          route.rel = "noopener noreferrer";
          popup.append(title, address, route);
          const marker = L.marker([s.lat, s.lng], { icon: icon(s) })
            .addTo(m)
            .bindPopup(popup);
          marker.on("click", () => callback.current?.(s.id));
          markers.current[s.id] = marker;
        });
        if (onlyMain) m.setView([BRAND.hq.lat, BRAND.hq.lng], 15);
        else
          m.fitBounds(
            L.latLngBounds(list.map((s) => [s.lat, s.lng] as [number, number])),
            { padding: [40, 40] },
          );
        const initial = list.find((s) => s.id === selected.current);
        if (initial) {
          m.setView([initial.lat, initial.lng], 15);
          markers.current[initial.id]?.openPopup();
        }
        resize = new ResizeObserver(() => m.invalidateSize({ pan: false }));
        resize.observe(el.current);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
      resize?.disconnect();
      map.current?.remove();
      map.current = null;
      markers.current = {};
    };
  }, [zoom, onlyMain]);
  return (
    <div className={`relative isolate z-0 ${className ?? "h-full w-full"}`}>
      <div
        ref={el}
        className="h-full w-full"
        data-lenis-prevent
        role="region"
        aria-label="Carte des points de vente Ivoire Bike"
      />
      {failed && (
        <div
          className="absolute inset-x-4 top-4 z-[500] rounded-xl bg-black/90 p-4 text-sm text-white"
          role="status"
        >
          Le fond de carte est momentanément indisponible. Utilisez le lien
          Google Maps ci-dessous.
        </div>
      )}
      <a
        href={BRAND.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-3 right-3 z-[500] rounded-full bg-black px-4 py-3 text-sm font-bold text-white shadow-lg"
      >
        Ouvrir Google Maps
      </a>
    </div>
  );
}
