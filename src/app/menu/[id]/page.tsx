import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { AddToCartButton } from "@/components/AddToCartButton";
import { Recommendations } from "@/components/Recommendations";
import { AllergenList, BrushRing, JsonLd, PriceTag } from "@/components/ui";
import { ViewItem } from "@/components/ViewItem";
import { CONTENT_CHECKED_AT, categorySlug, getProduct, locations, menuProducts, primaryCategory } from "@/lib/content";
import { formatDateNL, formatPrice, splitIngredients } from "@/lib/format";
import { SITE } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return menuProducts.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const p = getProduct((await params).id);
  if (!p) return {};
  const desc = [p.pieces ? `${p.pieces} stuks` : null, p.description.join(", ")].filter(Boolean).join(" · ");
  return {
    title: `${p.name} bestellen`,
    description: `${p.name} van Hayai Sushi${desc ? `: ${desc}` : ""}. ${p.priceMin != null ? `Vanaf ${formatPrice(p.priceMin)}. ` : ""}Bezorgen of afhalen.`,
    alternates: { canonical: `/menu/${p.id}` },
    openGraph: p.image ? { images: [p.image] } : undefined,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const p = getProduct((await params).id);
  if (!p) notFound();
  const cat = primaryCategory(p);
  const isBox = p.description.some((l) => l.startsWith("- "));
  const notAt = locations.filter((l) => !p.availableAt.includes(l.slug));
  const priceVaries = p.priceMin !== p.priceMax;

  return (
    <article className="container-x pb-24 pt-24 lg:pt-28">
      <ViewItem id={p.id} name={p.name} />
      <nav aria-label="Kruimelpad" className="text-sm text-grijs">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link href="/" className="hover:text-nori">Home</Link></li>
          <li aria-hidden>/</li>
          <li><Link href="/menu" className="hover:text-nori">Menu</Link></li>
          <li aria-hidden>/</li>
          <li><Link href={`/menu?categorie=${categorySlug(cat)}`} className="hover:text-nori">{cat}</Link></li>
          <li aria-hidden>/</li>
          <li aria-current="page" className="font-semibold text-nori">{p.name}</li>
        </ol>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="on-dark relative isolate overflow-hidden rounded-[12px] bg-nori">
          <BrushRing className="absolute -right-16 -top-16 z-10 h-64 w-64 text-rood opacity-80" strokeWidth={6} />
          <div className="relative aspect-[3/2]">
            {p.image ? (
              <Image src={p.image} alt={`${p.name} van Hayai Sushi${p.description.length ? `: ${p.description.join(", ")}` : ""}`} fill priority sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
            ) : (
              <p className="flex h-full items-center justify-center text-white/60">Geen productfoto beschikbaar op de bron</p>
            )}
          </div>
        </div>

        <div>
          <p className="eyebrow text-knop">{cat}</p>
          <h1 className="mt-3 text-[clamp(2.6rem,5.5vw,4.8rem)]">{p.name}</h1>
          <p className="mt-4 text-2xl font-black">
            <PriceTag product={p} />
            {p.pieces && <span className="ml-3 text-base font-semibold text-grijs">{p.pieces} stuks</span>}
            {p.unit && <span className="ml-3 text-base font-semibold text-grijs">{p.unit}</span>}
          </p>

          {p.description.length > 0 && (
            <div className="mt-8">
              <h2 className="text-lg font-black tracking-tight">{isBox ? "In de box" : "Ingrediënten"}</h2>
              {isBox ? (
                <ul className="mt-3 space-y-1.5">
                  {p.description.map((l) => <li key={l}>{l.replace(/^-\s*/, "")}</li>)}
                </ul>
              ) : (
                <div className="mt-3 space-y-3">
                  {p.description.map((line) => {
                    const m = line.match(/^(Binnenkant|Buitenkant):/i);
                    return (
                      <div key={line}>
                        {m && <p className="mb-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-grijs">{m[1]}</p>}
                        <ul className="flex flex-wrap gap-2">
                          {splitIngredients(line).map((i) => <li key={i} className="rounded-full bg-white px-3 py-1.5 text-sm font-semibold">{i}</li>)}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          <div className="mt-8">
            <h2 className="text-lg font-black tracking-tight">Allergenen</h2>
            <div className="mt-3"><AllergenList product={p} /></div>
            {p.allergenStatus === "varies" && <p className="mt-2 text-sm text-grijs">Let op: de vermelde allergenen verschillen per vestiging. Controleer bij jouw vestiging.</p>}
            <p className="mt-3 text-xs text-grijs">Volgens hayaisushi.nl. Kruisbesmetting is niet vermeld — heb je een ernstige allergie, neem dan contact op met de vestiging.</p>
          </div>

          {p.choices && (
            <p className="mt-6 text-sm text-grijs"><strong className="text-nori">Opties bij bestellen</strong> (o.a.): {p.choices.replace(/\s*en meer\.\.\.$/, "")}. Opties kunnen per vestiging verschillen.</p>
          )}

          <div className="mt-10 flex flex-wrap gap-3">
            <AddToCartButton id={p.id} name={p.name} />
            <Link href="/vestigingen" className="btn btn-ghost">Kies vestiging &amp; bestel</Link>
          </div>

          <details className="mt-8 border-t border-nori/15 pt-5">
            <summary className="cursor-pointer text-sm font-extrabold">
              Beschikbaar bij {p.availableAt.length} van {locations.length} vestigingen{priceVaries ? " · prijs verschilt per vestiging" : ""}
            </summary>
            <div className="mt-3 text-sm text-grijs">
              {notAt.length > 0 && <p>Niet op de menukaart van: {notAt.map((l) => l.name).join(", ")}.</p>}
              {priceVaries && (
                <ul className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-3">
                  {locations.filter((l) => p.availableAt.includes(l.slug)).map((l) => (
                    <li key={l.slug} className="flex justify-between gap-2"><span>{l.name}</span><span className="font-semibold text-nori">{formatPrice(p.priceByLocation[l.slug])}</span></li>
                  ))}
                </ul>
              )}
              <p className="mt-3">Bron: menukaarten op hayaisushi.nl/bestellen/[vestiging], gecontroleerd op {formatDateNL(CONTENT_CHECKED_AT)}.</p>
            </div>
          </details>
        </div>
      </div>

      <Recommendations productId={p.id} />

      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "MenuItem",
            name: p.name,
            description: p.description.join(", ") || undefined,
            image: p.image ?? undefined,
            url: `${SITE.url}/menu/${p.id}`,
            ...(p.priceMin != null ? { offers: { "@type": "Offer", price: p.priceMin.toFixed(2), priceCurrency: "EUR", availability: "https://schema.org/InStock" } } : {}),
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
              { "@type": "ListItem", position: 2, name: "Menu", item: `${SITE.url}/menu` },
              { "@type": "ListItem", position: 3, name: p.name, item: `${SITE.url}/menu/${p.id}` },
            ],
          },
        ]}
      />
    </article>
  );
}
