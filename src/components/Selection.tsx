"use client";
import useSelection from "./useSelection";
import { products } from "@/data/catalog";
import { quoteUrl } from "@/lib/catalog";
import { Picture, Notice, Button } from "./ui";
export default function Selection() {
  const [ids, setIds] = useSelection();
  const list = products.filter((p) => ids.includes(p.slug));
  function remove(slug: string) {
    const next = ids.filter((s) => s !== slug);
    setIds(next);
  }
  return (
    <section className="wrap selection">
      {list.length ? (
        <>
          <div className="comparison">
            {list.map((p) => (
              <article key={p.slug}>
                <Picture name={p.image} alt={p.name} />
                <h2>{p.name}</h2>
                {p.specs.map(([k, v]) => (
                  <div className="spec" key={k}>
                    <span>{k}</span>
                    <strong>{v}</strong>
                  </div>
                ))}
                <button className="text-button" onClick={() => remove(p.slug)}>
                  Retirer
                </button>
              </article>
            ))}
          </div>
          <a
            className="button"
            href={quoteUrl(
              list.map((p) => p.name),
              "ma sélection",
            )}
            target="_blank"
            rel="noreferrer"
          >
            Demander les modèles et prix réels
          </a>
        </>
      ) : (
        <div className="empty">
          <h2>Le début d’une belle histoire.</h2>
          <p>
            Ajoutez jusqu’à trois modèles ou équipements pour les comparer et
            poser vos questions à l’équipe.
          </p>
          <Button href="/catalogue/">Explorer les motos</Button>
        </div>
      )}
      <Notice />
    </section>
  );
}
