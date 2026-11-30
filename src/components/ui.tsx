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

export function ProductCard({ product, location, priority = false }: { product: Product; location?: string | null; priority?: boolean }) {
  const unavailable = location ? !product.availableAt.includes(location) : false;
  return (
    <article className={`group relative flex flex-col ${unavailable ? "opacity-50" : ""}`}>
      <Link href={`/menu/${product.id}`} className="block">
        <div className="relative aspect-[3/2] overflow-hidden rounded-[12px] bg-nori">
          {product.imageSmall ? (
            <Image
              src={product.image ?? product.imageSmall}
              alt={`${product.name} — productfoto Hayai Sushi`}
              fill
              sizes="(min-width:1280px) 300px, (min-width:768px) 33vw, 50vw"
              priority={priority}
              className="object-cover transition-transform duration-700 ease-[var(--ease-hayai)] group-hover:scale-[1.06]"
            />
          ) : (
            <div className="flex h-full items-center justify-center p-4 text-center text-sm font-semibold text-white/60">Geen productfoto op de bron</div>
          )}
          {product.pieces && (
            <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-extrabold text-nori">{product.pieces} st.</span>
          )}
        </div>
        <h3 className="mt-3 text-lg font-extrabold leading-tight tracking-tight">
          <span className="link-underline">{product.name}</span>
        </h3>
      </Link>
      <p className="mt-1 line-clamp-2 text-sm text-grijs">{product.description.join(" · ") || primaryCategory(product)}</p>
      <div className="mt-auto flex items-center justify-between gap-3 pt-3">
        <span className="text-base font-extrabold"><PriceTag product={product} location={location} /></span>
        {!unavailable && <AddToCartButton id={product.id} name={product.name} compact />}
      </div>
    </article>
  );
}
