"use client";
import { useEffect, useRef } from "react";
import type { Map as LMap, Marker } from "leaflet";
import "leaflet/dist/leaflet.css";
import { STORES, type Store } from "@/lib/data";

export default function StoreMap({ activeId, onSelect, zoom = 12, className }: { activeId?: string; onSelect?: (id: string) => void; zoom?: number; className?: string }) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<LMap | null>(null);
  const markers = useRef<Record<string, Marker>>({});

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !el.current || map.current) return;
      const m = L.map(el.current, { zoomControl: true, scrollWheelZoom: false, attributionControl: true }).setView([5.36, -4.0], zoom);
      L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: "abcd",
        maxZoom: 19,
      }).addTo(m);
      const icon = (s: Store) =>
        L.divIcon({
          className: "",
          html: `<div class="ib-marker" style="width:${s.main ? 26 : 18}px;height:${s.main ? 26 : 18}px"><span></span><div style="position:absolute;inset:3px;border-radius:9999px;background:#e10600;border:3px solid #fff"></div></div>`,
          iconSize: [s.main ? 26 : 18, s.main ? 26 : 18],
          iconAnchor: [s.main ? 13 : 9, s.main ? 13 : 9],
        });
      STORES.forEach((s) => {
        const mk = L.marker([s.lat, s.lng], { icon: icon(s) })
          .addTo(m)
          .bindPopup(
            `<strong style="font-size:14px">${s.name}</strong><br/><span style="opacity:.7">${s.address}</span><br/><a style="color:#e10600;font-weight:700" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}">Itinéraire →</a>`,
          );
        mk.on("click", () => onSelect?.(s.id));
        markers.current[s.id] = mk;
      });
      const b = L.latLngBounds(STORES.map((s) => [s.lat, s.lng] as [number, number]));
      m.fitBounds(b, { padding: [60, 60] });
      map.current = m;
    })();
    return () => {
      cancelled = true;
      map.current?.remove();
      map.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!activeId || !map.current) return;
    const s = STORES.find((x) => x.id === activeId);
    if (!s) return;
    map.current.flyTo([s.lat, s.lng], 15, { duration: 1.4 });
    markers.current[activeId]?.openPopup();
  }, [activeId]);

  return <div ref={el} className={className ?? "h-full w-full"} data-lenis-prevent />;
}
