"use client";

import { Check } from "lucide-react";
import { useCart } from "./cart/CartProvider";

export function SetLocationButton({ slug, name }: { slug: string; name: string }) {
  const { location, setLocation } = useCart();
  const active = location === slug;
  return (
    <button type="button" onClick={() => setLocation(slug)} aria-pressed={active} className="btn btn-ghost-light">
      {active && <Check size={18} aria-hidden />}
      {active ? `${name} is je vestiging` : "Maak dit mijn vestiging"}
    </button>
  );
}
