"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Info } from "lucide-react";
import { ALLERGEN_LABELS, getProduct, products } from "@/lib/content";
import { recommendSimilar } from "@/lib/recommend";
import { useAllergenFilter } from "@/lib/useAllergenFilter";
import { useCart } from "./cart/CartProvider";
import { PriceTag } from "./ui";
import { track } from "@/lib/analytics";

/**
 * "Bekijk vergelijkbare gerechten" — content-based, met uitleg waarom.
 * Respecteert altijd het allergenenfilter van de bezoeker (lokaal opgeslagen).
 */
export function Recommendations({ productId }: { productId: string }) {
  const base = getProduct(productId)!;
  const { excluded } = useAllergenFilter();
  const { location } = useCart();
  const [why, setWhy] = useState(false);
  const recs = useMemo(
    () => recommendSimilar(base, products, { limit: 4, excludedAllergens: excluded, locationSlug: location }),
    [base, excluded, location],
  );
  if (!recs.length) return null;

  return (
    <section aria-labelledby="recs-title" className="mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-knop">Misschien ook iets voor jou</p>
          <h2 id="recs-title" className="mt-3 text-[clamp(2rem,4vw,3rem)]">Bekijk vergelijkbare gerechten</h2>
        </div>
        <button type="button" onClick={() => setWhy((w) => !w)} aria-expanded={why} className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4">
          <Info size={16} aria-hidden /> Hoe kiezen we dit?
        </button>
      </div>
      {why && (
        <div className="mt-4 max-w-3xl rounded-[12px] bg-white p-5 text-sm">
          <p>
            Deze suggesties zijn berekend op basis van <strong>productkenmerken van de menukaart</strong>: gedeelde ingrediënten, hetzelfde soort gerecht,
            een vergelijkbare prijs en dezelfde menucategorie. We gebruiken <strong>geen</strong> klantgegevens of bestelgeschiedenis — dit is een
            rule-based prototype, geen getraind machine-learningmodel.
          </p>
          {excluded.length > 0 && (
            <p className="mt-2">Je allergenenfilter is actief ({excluded.map((a) => ALLERGEN_LABELS[a]).join(", ")}): gerechten met die allergenen of zonder allergeneninformatie worden niet getoond.</p>
          )}
        </div>
      )}
      <ul className="mt-8 grid gap-6 min-[460px]:grid-cols-2 lg:grid-cols-4">
        {recs.map(({ product: p, reasons }) => (
          <li key={p.id}>
            <Link href={`/menu/${p.id}`} className="group block" onClick={() => track("recommendation_click", { from: base.id, to: p.id })}>
              <div className="relative aspect-[3/2] overflow-hidden rounded-[12px] bg-nori">
                {p.image && <Image src={p.image} alt={`${p.name} — productfoto`} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />}
              </div>
              <h3 className="mt-3 text-lg font-extrabold tracking-tight"><span className="link-underline">{p.name}</span></h3>
            </Link>
            <p className="text-sm font-extrabold"><PriceTag product={p} location={location} /></p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {reasons.slice(0, 2).map((r) => (
                <li key={r} className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold">{r}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
