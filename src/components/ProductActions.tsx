"use client";
import { useState } from "react";
import { products } from "@/data/catalog";
import { quoteUrl } from "@/lib/catalog";
export default function ProductActions({ slug }: { slug: string }) {
  const [message, setMessage] = useState("");
  const p = products.find((p) => p.slug === slug)!;
  function save() {
    try {
      const v = JSON.parse(
        localStorage.getItem("ivoirebike-selection") || "[]",
      );
      const a = Array.isArray(v)
        ? v.filter((x) => products.some((p) => p.slug === x)).slice(0, 3)
        : [];
      if (a.includes(slug)) {
        setMessage("Ce produit est déjà dans votre sélection.");
        return;
      }
      if (a.length === 3) {
        setMessage(
          "Votre sélection est pleine. Retirez un produit sur la page Ma sélection.",
        );
        return;
      }
      localStorage.setItem(
        "ivoirebike-selection",
        JSON.stringify([...a, slug]),
      );
      setMessage("Ajouté. Retrouvez-le dans Ma sélection.");
    } catch {
      setMessage(
        "Le stockage local est indisponible. Contactez-nous directement sur WhatsApp.",
      );
    }
  }
  return (
    <>
      <a
        className="button"
        href={quoteUrl([p.name])}
        target="_blank"
        rel="noreferrer"
      >
        Demander le modèle & le prix
      </a>
      <button className="outline-button" onClick={save}>
        Ajouter à ma sélection
      </button>
      <p className="status" role="status">
        {message}
      </p>
    </>
  );
}
