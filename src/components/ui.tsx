import Link from "next/link";
import Image from "next/image";
import { ALLERGEN_LABELS, type Product, priceAt, primaryCategory } from "@/lib/content";
import { formatPrice } from "@/lib/format";
import { AddToCartButton } from "./AddToCartButton";

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

/** Penseelring — origineel SVG-motief, geïnspireerd op de rode cirkel uit het logo (geen kopie). */
export function BrushRing({ className = "", strokeWidth = 7, ...rest }: { className?: string; strokeWidth?: number } & React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden fill="none" {...rest}>
      <path
        data-ring
        d="M158 44 C 128 16, 66 18, 38 60 C 12 100, 30 160, 84 176 C 122 188, 160 172, 176 146"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        pathLength={1}
      />
      <path
        data-ring
        d="M150 36 C 162 42, 170 50, 174 58"
        stroke="currentColor"
        strokeWidth={strokeWidth * 0.55}
        strokeLinecap="round"
        pathLength={1}
      />
    </svg>
  );
}

export function AllergenList({ product, compact = false }: { product: Product; compact?: boolean }) {
  if (product.allergenStatus === "unknown") {
    return (
      <p className={`${compact ? "text-xs" : "text-sm"} font-semibold text-grijs`}>
        Allergeneninformatie niet vermeld op de bron — vraag dit na bij de vestiging.
      </p>
    );
  }
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Bevat allergenen">
      {product.allergens.map((a) => (
        <li key={a} className={`rounded-full border border-nori/20 px-2.5 py-0.5 ${compact ? "text-[0.7rem]" : "text-xs"} font-semibold`}>
          {ALLERGEN_LABELS[a] ?? a}
        </li>
      ))}
    </ul>
  );
}

export function PriceTag({ product, location }: { product: Product; location?: string | null }) {
  const p = priceAt(product, location);
  if (location) return <>{p == null ? "Niet bij deze vestiging" : formatPrice(p)}</>;
  if (product.priceMin == null) return <>Prijs per vestiging</>;
  return product.priceMin === product.priceMax ? <>{formatPrice(product.priceMin)}</> : <>vanaf {formatPrice(product.priceMin)}</>;
}

/** Productkaart V2 — editorial: fotografie + typografie bepalen de hiërarchie, geen "SaaS-kaartjes". */
export function ProductCard({ product, location, priority = false, index }: { product: Product; location?: string | null; priority?: boolean; index?: number }) {
  const unavailable = location ? !product.availableAt.includes(location) : false;
  return (
    <article className={`group relative flex flex-col border-t border-nori/80 pt-3 ${unavailable ? "opacity-45" : ""}`}>
      <div className="mb-3 flex items-center justify-between">
        <span className="tech text-grijs">{index != null ? String(index + 1).padStart(2, "0") : primaryCategory(product)}</span>
        <span className="tech text-grijs">{product.pieces ? `${product.pieces} stuks` : product.unit ?? ""}</span>
      </div>
      <Link href={`/menu/${product.id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-inkt">
          {product.imageSmall ? (
            <Image
              src={product.image ?? product.imageSmall}
              alt={`${product.name} — productfoto Hayai Sushi`}
              fill
              sizes="(min-width:1280px) 25vw, (min-width:768px) 33vw, 50vw"
              priority={priority}
              className="object-cover transition-transform duration-700 ease-[var(--ease-hayai)] group-hover:scale-[1.06]"
            />
          ) : (
            <div className="tech flex h-full items-center justify-center p-4 text-center text-white/50">Geen productfoto op de bron</div>
          )}
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-rood transition-transform duration-500 group-hover:scale-x-100" />
        </div>
        <h3 className="display-x mt-4 text-[clamp(1.7rem,2.3vw,2.3rem)] leading-[0.85]">{product.name}</h3>
      </Link>
      <p className="mt-2 line-clamp-2 text-sm text-grijs">{product.description.map((l) => l.replace(/^-\s*/, "")).join(" · ") || primaryCategory(product)}</p>
      <div className="mt-auto flex items-end justify-between gap-3 pt-4">
        <span className="display-x text-[1.9rem] leading-none"><PriceTag product={product} location={location} /></span>
        {!unavailable && <AddToCartButton id={product.id} name={product.name} compact />}
      </div>
    </article>
  );
}
