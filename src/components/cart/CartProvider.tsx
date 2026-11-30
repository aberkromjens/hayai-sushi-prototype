"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProduct, priceAt } from "@/lib/content";
import { track } from "@/lib/analytics";

/**
 * Prototype-winkelmand. Wordt alleen in localStorage van de bezoeker bewaard.
 * Geen persoonsgegevens, geen server, geen betaling.
 */
export type OrderMode = "bezorgen" | "afhalen";
type Line = { id: string; qty: number };
type State = { lines: Line[]; location: string | null; mode: OrderMode; wasteOptions: string[] };

type Ctx = State & {
  count: number;
  subtotal: number | null; // null = vestiging nog niet gekozen
  add: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  setLocation: (slug: string | null) => void;
  setMode: (m: OrderMode) => void;
  toggleWaste: (id: string) => void;
  lastAdded: { id: string; at: number } | null;
  hydrated: boolean;
};

const CartContext = createContext<Ctx | null>(null);
const KEY = "hayai-prototype-cart-v1";
const initial: State = { lines: [], location: null, mode: "bezorgen", wasteOptions: [] };

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>(initial);
  const [hydrated, setHydrated] = useState(false);
  const [lastAdded, setLastAdded] = useState<Ctx["lastAdded"]>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as State;
        // alleen bestaande producten terugzetten (inputvalidatie)
        parsed.lines = (parsed.lines ?? []).filter((l) => getProduct(l.id) && l.qty > 0 && l.qty < 100);
        setState({ ...initial, ...parsed });
      }
    } catch {
      /* corrupte opslag negeren */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(KEY, JSON.stringify(state));
  }, [state, hydrated]);

  const add = useCallback((id: string, qty = 1) => {
    const p = getProduct(id);
    if (!p) return;
    setState((s) => {
      const ex = s.lines.find((l) => l.id === id);
      const lines = ex
        ? s.lines.map((l) => (l.id === id ? { ...l, qty: Math.min(99, l.qty + qty) } : l))
        : [...s.lines, { id, qty }];
      return { ...s, lines };
    });
    setLastAdded({ id, at: Date.now() });
    track("add_to_cart", { item_id: id, item_name: p.name, quantity: qty });
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setState((s) => ({
      ...s,
      lines: qty <= 0 ? s.lines.filter((l) => l.id !== id) : s.lines.map((l) => (l.id === id ? { ...l, qty: Math.min(99, qty) } : l)),
    }));
    if (qty <= 0) track("remove_from_cart", { item_id: id });
  }, []);

  const remove = useCallback((id: string) => {
    setState((s) => ({ ...s, lines: s.lines.filter((l) => l.id !== id) }));
    track("remove_from_cart", { item_id: id });
  }, []);

  // Stabiele callbacks (useCallback) en geen state-update als de waarde gelijk blijft:
  // voorkomt render-lussen in componenten die deze functies in een effect aanroepen.
  const clear = useCallback(() => setState((s) => (s.lines.length ? { ...s, lines: [] } : s)), []);
  const setLocation = useCallback((slug: string | null) => {
    setState((s) => (s.location === slug ? s : { ...s, location: slug }));
    if (slug) track("select_location", { location: slug });
  }, []);
  const setMode = useCallback((mode: OrderMode) => setState((s) => (s.mode === mode ? s : { ...s, mode })), []);
  const toggleWaste = useCallback(
    (id: string) =>
      setState((s) => ({
        ...s,
        wasteOptions: s.wasteOptions.includes(id) ? s.wasteOptions.filter((x) => x !== id) : [...s.wasteOptions, id],
      })),
    [],
  );

  const value = useMemo<Ctx>(() => {
    const count = state.lines.reduce((n, l) => n + l.qty, 0);
    let subtotal: number | null = null;
    if (state.location) {
      subtotal = 0;
      for (const l of state.lines) {
        const p = getProduct(l.id);
        const price = p ? priceAt(p, state.location) : null;
        if (price != null) subtotal += price * l.qty;
      }
      subtotal = Math.round(subtotal * 100) / 100;
    }
    return {
      ...state,
      count,
      subtotal,
      add,
      setQty,
      remove,
      clear,
      setLocation,
      setMode,
      toggleWaste,
      lastAdded,
      hydrated,
    };
  }, [state, add, setQty, remove, clear, setLocation, setMode, toggleWaste, lastAdded, hydrated]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart buiten CartProvider");
  return ctx;
}
