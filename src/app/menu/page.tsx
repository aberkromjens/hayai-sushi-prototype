import type { Metadata } from "next";
import { Suspense } from "react";
import { MenuExplorer } from "@/components/MenuExplorer";
import { JsonLd, ProductCard } from "@/components/ui";
import { CONTENT_CHECKED_AT, categories, categorySlug, locations, menuProducts, primaryCategory, productsInCategory } from "@/lib/content";
import { formatDateNL } from "@/lib/format";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Menu — sushi, poké bowls, boxen en meer",
  description: `Het volledige menu van Hayai Sushi: ${menuProducts.length} gerechten waaronder poké bowls, sushiboxen, uramaki, speciale rolls en bites. Zoek, filter op allergenen en bekijk prijzen per vestiging.`,
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  return (
    <div className="container-x pb-24 pt-28 lg:pt-32">
      <p className="tech text-grijs">Hayai Sushi — menukaart · {menuProducts.length} gerechten · {categories.length} categorieën</p>
      <h1 className="display-x mt-4 text-[clamp(5rem,17vw,17rem)]">Het <span className="text-rood">menu.</span></h1>
      <p className="mt-4 max-w-2xl text-lg text-grijs">
        Bekijk alles meteen — kies pas een vestiging als je wilt bestellen. Prijzen en beschikbaarheid kunnen per vestiging verschillen.
        Menu gecontroleerd op {formatDateNL(CONTENT_CHECKED_AT)} bij alle {locations.length} vestigingen op hayaisushi.nl.
      </p>
      <div className="mt-10">
        {/* Fallback = volledige server-gerenderde menukaart: leesbaar zonder JavaScript, voor zoekmachines en AI-crawlers (GEO). */}
        <Suspense
          fallback={categories.map((c) => (
            <section key={c} className="mt-20" aria-labelledby={`ssr-${categorySlug(c)}`}>
              <h2 id={`ssr-${categorySlug(c)}`} className="display-x border-b-2 border-nori pb-3 text-[clamp(3rem,7vw,6.5rem)]">{c}</h2>
              <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 min-[460px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {productsInCategory(c).filter((p) => primaryCategory(p) === c).map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
              </div>
            </section>
          ))}
        >
          <MenuExplorer />
        </Suspense>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Menu",
          name: "Menu Hayai Sushi",
          inLanguage: "nl-NL",
          url: `${SITE.url}/menu`,
          hasMenuSection: categories.map((c) => ({
            "@type": "MenuSection",
            name: c,
            hasMenuItem: productsInCategory(c).map((p) => ({
              "@type": "MenuItem",
              name: p.name,
              description: p.description.join(", ") || undefined,
              url: `${SITE.url}/menu/${p.id}`,
              ...(p.priceMin != null ? { offers: { "@type": "Offer", price: p.priceMin.toFixed(2), priceCurrency: "EUR" } } : {}),
            })),
          })),
        }}
      />
    </div>
  );
}
