"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { getLocation, locations } from "@/lib/content";
import { useCart } from "./cart/CartProvider";
import { track } from "@/lib/analytics";

/** Eén primaire actie: kies vestiging → door naar de officiële bestelomgeving. */
export function QuickOrder({ source, mode, dark = false }: { source: string; mode?: "bezorgen" | "afhalen"; dark?: boolean }) {
  const { location, setLocation, setMode } = useCart();
  const [slug, setSlug] = useState("");
  useEffect(() => setSlug(location ?? ""), [location]);
  useEffect(() => { if (mode) setMode(mode); }, [mode, setMode]);
  const loc = slug ? getLocation(slug) : null;

  return (
    <form
      className="flex w-full max-w-xl flex-col gap-3 sm:flex-row"
      onSubmit={(e) => {
        e.preventDefault();
        if (!loc) return;
        setLocation(loc.slug);
        track("click_order", { location: loc.slug, source });
        window.open(loc.orderUrl, "_blank", "noopener,noreferrer");
      }}
    >
      <label className="flex-1">
        <span className="sr-only">Kies je vestiging</span>
        <select required value={slug} onChange={(e) => setSlug(e.target.value)} className={`field ${dark ? "border-white/20" : ""}`}>
          <option value="">Kies je vestiging…</option>
          {locations.map((l) => <option key={l.slug} value={l.slug}>Hayai {l.name}</option>)}
        </select>
      </label>
      <button type="submit" className="btn btn-primary" disabled={!loc}>
        Bestel nu <ArrowUpRight size={18} aria-hidden />
        <span className="sr-only">(officiële bestelomgeving, nieuw tabblad)</span>
      </button>
    </form>
  );
}
