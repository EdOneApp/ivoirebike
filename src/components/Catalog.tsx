"use client";
import { useState } from "react";
import { products, categories } from "@/data/catalog";
import { filterProducts, toggleSelection } from "@/lib/catalog";
import useSelection from "./useSelection";
import { Card, Notice, Button } from "./ui";
export default function Catalog({
  initialCategory = "tous",
  type = "moto",
}: {
  initialCategory?: string;
  type?: string;
}) {
  const [category, setCategory] = useState(initialCategory),
    [query, setQuery] = useState(""),
    [selected, setSelected] = useSelection(),
    [message, setMessage] = useState("");
  function toggle(s: string) {
    if (!selected.includes(s) && selected.length === 3) {
      setMessage(
        "Votre sélection contient déjà 3 produits. Retirez-en un pour continuer.",
      );
      return;
    }
    const next = toggleSelection(selected, s);
    setSelected(next);
    setMessage("Sélection mise à jour.");
  }
  const list = filterProducts(products, query, category, type);
  return (
    <section className="wrap catalogue">
      <div className="catalog-toolbar">
        <label className="search">
          Rechercher
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              type === "moto" ? "Une moto, un style…" : "Casque, gants…"
            }
          />
        </label>
        {
          <label>
            Votre univers
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="tous">
                {type === "moto" ? "Tous les styles" : "Tous les équipements"}
              </option>
              {(type === "moto"
                ? categories
                : [
                    { slug: "protection", name: "Vestes, gants & bottines" },
                    { slug: "casques", name: "Casques" },
                    { slug: "accessoires", name: "Accessoires" },
                    { slug: "pieces", name: "Pièces & entretien" },
                  ]
              ).map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
        }
        <Button href="/selection/">Ma sélection ({selected.length}/3)</Button>
      </div>
      <p className="result-count" aria-live="polite">
        {list.length}{" "}
        {type === "moto"
          ? list.length === 1
            ? "modèle"
            : "modèles"
          : list.length === 1
            ? "équipement"
            : "équipements"}{" "}
        à découvrir
      </p>
      <div className="product-grid">
        {list.map((p) => (
          <div key={p.slug}>
            <Card product={p} />
            <button
              className={`compare-button ${selected.includes(p.slug) ? "active" : ""}`}
              onClick={() => toggle(p.slug)}
            >
              {selected.includes(p.slug)
                ? "Retirer de ma sélection"
                : "Ajouter à ma sélection"}
            </button>
          </div>
        ))}
      </div>
      {list.length === 0 && (
        <div className="empty">
          <h2>Aucun résultat pour cette recherche.</h2>
          <button
            className="button"
            onClick={() => {
              setQuery("");
              setCategory("tous");
            }}
          >
            Réinitialiser les filtres
          </button>
        </div>
      )}
      <p className="sr-only" role="status">
        {message}
      </p>
      <Notice />
    </section>
  );
}
