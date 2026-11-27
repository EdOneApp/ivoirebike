"use client";
import { useSyncExternalStore } from "react";
import { products } from "@/data/catalog";
const key = "ivoirebike-selection";
let memory = "[]";
function snapshot() {
  try {
    return localStorage.getItem(key) || memory;
  } catch {
    return memory;
  }
}
function server() {
  return "[]";
}
function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("ivoirebike-selection-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("ivoirebike-selection-change", callback);
  };
}
export function readSelection(raw: string): string[] {
  try {
    const v = JSON.parse(raw);
    return Array.isArray(v)
      ? [
          ...new Set(
            v.filter(
              (x) =>
                typeof x === "string" && products.some((p) => p.slug === x),
            ),
          ),
        ].slice(0, 3)
      : [];
  } catch {
    return [];
  }
}
export function writeSelection(ids: string[]) {
  memory = JSON.stringify(ids);
  try {
    localStorage.setItem(key, memory);
  } catch {}
  window.dispatchEvent(new Event("ivoirebike-selection-change"));
}
export default function useSelection(): [string[], (ids: string[]) => void] {
  const raw = useSyncExternalStore(subscribe, snapshot, server);
  return [readSelection(raw), writeSelection];
}
