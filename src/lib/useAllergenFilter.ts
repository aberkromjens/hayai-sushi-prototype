"use client";

import { useEffect, useState } from "react";

const KEY = "hayai-allergen-exclusions";

/** Gekozen allergenen-uitsluitingen, lokaal bewaard zodat aanbevelingen ze ook respecteren. */
export function useAllergenFilter() {
  const [excluded, setExcluded] = useState<string[]>([]);
  useEffect(() => {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) ?? "[]");
      if (Array.isArray(v)) setExcluded(v.filter((x) => typeof x === "string").slice(0, 20));
    } catch {}
  }, []);
  const update = (next: string[]) => {
    setExcluded(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  };
  return {
    excluded,
    toggle: (a: string) => update(excluded.includes(a) ? excluded.filter((x) => x !== a) : [...excluded, a]),
    clear: () => update([]),
  };
}
