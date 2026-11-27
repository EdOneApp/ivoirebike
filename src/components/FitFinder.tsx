"use client";
import { useState } from "react";
import Link from "next/link";
export default function FitFinder() {
  const [use, setUse] = useState("ville"),
    [choice, setChoice] = useState("facile"),
    [result, setResult] = useState(false);
  const category =
    use === "escapade"
      ? "aventures"
      : choice === "caractere"
        ? "roadsters"
        : choice === "facile"
          ? "scooters"
          : "urbaines";
  return (
    <div className="fit-finder">
      <div>
        <span className="eyebrow">Le bon feeling</span>
        <h2>
          Votre style.
          <br />
          Votre moto.
        </h2>
        <p>
          Pour elle, pour lui, pour vous. On choisit selon l’usage et le
          confort, jamais selon une étiquette.
        </p>
      </div>
      <div className="fit-controls">
        <label>
          Votre terrain de jeu
          <select
            value={use}
            onChange={(e) => {
              setUse(e.target.value);
              setResult(false);
            }}
          >
            <option value="ville">La ville, tous les jours</option>
            <option value="travail">Les trajets professionnels</option>
            <option value="escapade">Les escapades</option>
          </select>
        </label>
        <label>
          Ce qui vous ressemble
          <select
            value={choice}
            onChange={(e) => {
              setChoice(e.target.value);
              setResult(false);
            }}
          >
            <option value="facile">Accessible et pratique</option>
            <option value="simple">Simple et polyvalent</option>
            <option value="caractere">Du caractère avant tout</option>
          </select>
        </label>
        <button className="button" onClick={() => setResult(true)}>
          Trouver mon univers
        </button>
        {result && (
          <div className="fit-result" role="status">
            <p>
              Commencez par notre univers <strong>{category}</strong>.
              L’essayage et les caractéristiques réelles restent essentiels pour
              valider votre choix.
            </p>
            <Link href={`/categories/${category}/`}>
              Découvrir cette sélection
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
