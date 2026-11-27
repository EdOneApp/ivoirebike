"use client";
import { useEffect, useRef, useState } from "react";
import { contact } from "@/data/catalog";
export default function Location() {
  const host = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let disposed = false;
    let map: import("leaflet").Map | undefined;
    import("leaflet")
      .then((L) => {
        if (disposed || !host.current) return;
        map = L.map(host.current, { scrollWheelZoom: false }).setView(
          [contact.lat, contact.lng],
          15,
        );
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution:
            '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
          maxZoom: 19,
        })
          .addTo(map)
          .on("tileerror", () => setFailed(true));
        L.marker([contact.lat, contact.lng], {
          icon: L.divIcon({
            className: "bike-pin",
            html: "<span>IB</span>",
            iconSize: [52, 64],
            iconAnchor: [26, 64],
          }),
        })
          .addTo(map)
          .bindPopup("Ivoire Bike · Point GPS fourni")
          .openPopup();
      })
      .catch(() => setFailed(true));
    return () => {
      disposed = true;
      map?.remove();
    };
  }, []);
  return (
    <>
      <div
        className="map"
        ref={host}
        aria-label="Carte du point GPS Ivoire Bike à Cocody, Abidjan"
      />
      {failed && (
        <p>
          Le fond de carte est indisponible.{" "}
          <a href={contact.maps}>Ouvrir l’itinéraire Google Maps</a>.
        </p>
      )}
      <p className="map-note">
        Position issue du lien transmis par Ivoire Bike : 5.3874, −3.9996. Aucun
        autre point de vente n’est annoncé. Confirmez le repère et les horaires
        avant votre visite.
      </p>
    </>
  );
}
