"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="error-page wrap">
      <h1>Un petit arrêt imprévu.</h1>
      <p>Essayez de recharger cette partie du site.</p>
      <button className="button" onClick={reset}>
        Réessayer
      </button>
    </section>
  );
}
