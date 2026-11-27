import test from "node:test";
import assert from "node:assert/strict";
import {
  filterProducts,
  toggleSelection,
  quoteUrl,
} from "../src/lib/catalog.ts";
const items = [
  {
    slug: "a",
    name: "Équipement intégral",
    category: "protection",
    type: "equipement",
  },
  { slug: "b", name: "Motion 125", category: "scooters", type: "moto" },
  { slug: "c", name: "Pulse 250", category: "roadsters", type: "moto" },
];
test("search folds accents and combines category and product type", () => {
  assert.deepEqual(
    filterProducts(items, "equipement").map((p) => p.slug),
    ["a"],
  );
  assert.equal(filterProducts(items, "motion", "scooters", "moto").length, 1);
  assert.equal(filterProducts(items, "motion", "roadsters", "moto").length, 0);
  assert.equal(filterProducts(items, "", "tous", "equipement").length, 1);
});
test("comparison limits to three and supports removal without duplicate", () => {
  assert.deepEqual(toggleSelection(["a", "b", "c"], "d"), ["a", "b", "c"]);
  assert.deepEqual(toggleSelection(["a", "b"], "a"), ["b"]);
  assert.deepEqual(toggleSelection(["a", "b"], "c"), ["a", "b", "c"]);
});
test("quote targets supplied phone and preserves special product text", () => {
  const url = new URL(quoteUrl(["Modèle A & B", "Équipement + casque"]));
  assert.equal(url.hostname, "wa.me");
  assert.equal(url.pathname, "/2250160700000");
  const text = url.searchParams.get("text");
  assert.ok(text.includes("Modèle A & B, Équipement + casque"));
  assert.ok(text.includes("confirmer les modèles réels"));
});
