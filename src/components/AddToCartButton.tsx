"use client";

import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { useCart } from "./cart/CartProvider";

export function AddToCartButton({ id, name, compact = false, className = "" }: { id: string; name: string; compact?: boolean; className?: string }) {
  const { add } = useCart();
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        add(id);
        setDone(true);
        setTimeout(() => setDone(false), 1400);
      }}
      className={`btn btn-primary ${compact ? "btn-sm !min-h-11 !px-4" : ""} ${className}`}
      aria-label={`${name} toevoegen aan winkelmand`}
    >
      {done ? <Check size={18} aria-hidden /> : <Plus size={18} aria-hidden />}
      <span className={compact ? "sr-only sm:not-sr-only" : ""}>{done ? "Toegevoegd" : "Toevoegen"}</span>
      <span className="sr-only" aria-live="polite">{done ? `${name} is toegevoegd` : ""}</span>
    </button>
  );
}
