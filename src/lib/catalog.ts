export type SearchProduct = {
  slug: string;
  name: string;
  category: string;
  type: string;
};
export function filterProducts<T extends SearchProduct>(
  items: T[],
  query = "",
  category = "tous",
  type = "tous",
): T[] {
  const q = query
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  return items.filter(
    (p) =>
      (category === "tous" || p.category === category) &&
      (type === "tous" || p.type === type) &&
      `${p.name} ${p.category}`
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .includes(q),
  );
}
export function toggleSelection(items: string[], slug: string, max = 3) {
  return items.includes(slug)
    ? items.filter((s) => s !== slug)
    : items.length < max
      ? [...items, slug]
      : items;
}
export function quoteUrl(names: string[], subject = "une moto") {
  const text = `Bonjour Ivoire Bike, je souhaite des informations sur ${subject}.${names.length ? "\nMa sélection : " + names.join(", ") + "." : ""}\nPouvez-vous confirmer les modèles réels, prix et disponibilités ?`;
  return "https://wa.me/2250160700000?text=" + encodeURIComponent(text);
}
