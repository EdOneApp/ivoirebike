"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface QuoteItem {
  slug: string;
  name: string;
  price: number;
  image: string;
  color?: string;
  qty: number;
}

interface QuoteState {
  items: QuoteItem[];
  open: boolean;
  add: (item: Omit<QuoteItem, "qty">) => void;
  remove: (slug: string, color?: string) => void;
  setQty: (slug: string, color: string | undefined, qty: number) => void;
  clear: () => void;
  setOpen: (open: boolean) => void;
  favorites: string[];
  toggleFav: (slug: string) => void;
}

export const useQuote = create<QuoteState>()(
  persist(
    (set) => ({
      items: [],
      open: false,
      favorites: [],
      add: (item) =>
        set((s) => {
          const found = s.items.find((i) => i.slug === item.slug && i.color === item.color);
          const items = found
            ? s.items.map((i) => (i === found ? { ...i, qty: i.qty + 1 } : i))
            : [...s.items, { ...item, qty: 1 }];
          return { items, open: true };
        }),
      remove: (slug, color) => set((s) => ({ items: s.items.filter((i) => !(i.slug === slug && i.color === color)) })),
      setQty: (slug, color, qty) =>
        set((s) => ({
          items: s.items.map((i) => (i.slug === slug && i.color === color ? { ...i, qty: Math.max(1, qty) } : i)),
        })),
      clear: () => set({ items: [] }),
      setOpen: (open) => set({ open }),
      toggleFav: (slug) =>
        set((s) => ({
          favorites: s.favorites.includes(slug) ? s.favorites.filter((f) => f !== slug) : [...s.favorites, slug],
        })),
    }),
    { name: "ivoirebike-quote", partialize: (s) => ({ items: s.items, favorites: s.favorites }) },
  ),
);
