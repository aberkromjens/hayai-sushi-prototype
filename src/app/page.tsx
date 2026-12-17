import { ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { ArtOfTheRoll, type ChapterView } from "@/components/home/ArtOfTheRoll";
import { BrandStory, DealsCampaign, Manifesto, MenuExplore, type CategoryPanel, type DealView } from "@/components/home/Sections";
import { LocationFinder } from "@/components/LocationFinder";
import { JsonLd } from "@/components/ui";
import { ART_ROLLS, THEME_BG } from "@/lib/rolls";
import { categories, categorySlug, getProduct, locations, menuProducts, primaryCategory, productsInCategory, type Product } from "@/lib/content";
import { dealSummary } from "@/lib/deals";
import { formatPrice, splitIngredients } from "@/lib/format";
import { SITE } from "@/lib/site";

const priceLabel = (p: Product) => (p.priceMin == null ? "Prijs per vestiging" : p.priceMin === p.priceMax ? formatPrice(p.priceMin) : `v.a. ${formatPrice(p.priceMin)}`);

export default function Home() {
  const heroProduct = getProduct("california-roll")!;

  const chapters: ChapterView[] = ART_ROLLS.map((r, i) => ({
    id: r.product.id,
    index: i,
    total: ART_ROLLS.length,
    name: r.product.name,
    pieces: r.product.pieces,
    priceLabel: priceLabel(r.product),
    image: r.product.image!,
    groups: r.product.description.map((line) => {
      const m = line.match(/^(Binnenkant|Buitenkant):/i);
      return { label: m ? m[1] : null, items: splitIngredients(line) };
    }),
    theme: r.theme,
    bg: THEME_BG[r.theme],
    nextBg: ART_ROLLS[i + 1] ? THEME_BG[ART_ROLLS[i + 1].theme] : "#f4f2ee",
    accent: r.accent,
    align: r.align,
    split: r.split,
    ghost: r.ghost,
    neon: r.neon,
    assets: r.assets,
    availableCount: r.product.availableAt.length,
    totalLocations: locations.length,
  }));

  const panels: CategoryPanel[] = categories
    .filter((c) => !["Extra's", "Drankjes", "Ben & Jerry's 100ml", "Ben & Jerry's 465ml"].includes(c))
    .map((c) => {
      const items = productsInCategory(c).filter((p) => primaryCategory(p) === c || c === "Vegetarische boxen");
      return { name: c, slug: categorySlug(c), count: productsInCategory(c).length, image: items.find((p) => p.image)?.image ?? null, examples: items.slice(0, 3).map((p) => p.name) };
    });

  const summary = dealSummary();
  const ordered = [...summary.filter((d) => d.productId === "supreme-box"), ...summary.filter((d) => d.productId !== "supreme-box")];
  const deals: DealView[] = ordered.map((d) => {
    const p = d.productId ? getProduct(d.productId) : null;
    return {
      title: d.title,
      text: d.text,
      price: p?.priceMin != null ? formatPrice(p.priceMin).replace(/\s/g, "") : null,
      productId: p?.id ?? null,
      image: p?.image ?? null,
      locations: d.locations.length,
      pieces: p?.pieces ?? null,
      contents: p ? p.description.map((l) => l.replace(/^-\s*\d+\s*stuks?\s*/i, "")).join(", ") : null,
    };
  });

  const pick = (ids: string[]) => ids.map(getProduct).filter((p): p is Product => Boolean(p?.image));
  const storyImgs = pick(["poke-grilled-salmon", "flamed-lovers-box", "sushi-deluxe-box"]).map((p) => ({ src: p.image!, alt: `${p.name} — productfoto Hayai Sushi` }));
  const grow = pick(["family-sushi-box", "luxury-box", "sushi-deluxe-box"])[0];

  return (
    <>
      <Hero product={heroProduct} locationCount={locations.length} />
      <Manifesto locationCount={locations.length} />
      <ArtOfTheRoll chapters={chapters} />
      <MenuExplore panels={panels} total={menuProducts.length} />
      <DealsCampaign deals={deals} totalLocations={locations.length} />
      <BrandStory images={storyImgs} growImage={{ src: grow.image!, alt: `${grow.name} — productfoto Hayai Sushi` }} locationCount={locations.length} />

      {/* Vestigingszoeker — bewust functioneel */}
      <section aria-labelledby="find-title" className="bg-rijst px-5 pb-24 pt-16 sm:px-8 md:px-[4vw] md:pb-[14vh]">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="tech text-grijs">Hoofdstuk 09 — Vestigingen</p>
            <h2 id="find-title" className="display-x mt-6 text-[clamp(3.6rem,8vw,8rem)]">{locations.length}× dichtbij.</h2>
            <p className="mt-4 max-w-sm text-grijs">Zoek op plaats of postcode, zie direct of er nu bezorgd of afgehaald kan worden, en bestel bij die vestiging.</p>
          </div>
          <div className="lg:col-span-8"><LocationFinder variant="compact" /></div>
        </div>
      </section>

      {/* App */}
      <section aria-labelledby="app-title" className="on-dark border-t border-white/10 bg-inkt px-5 py-16 text-white sm:px-8 md:px-[4vw]">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="tech text-white/50">Hayai Sushi app</p>
            <h2 id="app-title" className="display-x mt-4 text-[clamp(3rem,7vw,7rem)]">Download de <span className="text-rood">Hayai app.</span></h2>
            <p className="mt-3 text-white/70">En bestel met speciale app sushi deals.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={SITE.appStore} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light" data-event="app_download_click">App Store <ArrowUpRight size={16} aria-hidden /></a>
            <a href={SITE.playStore} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light" data-event="app_download_click">Google Play <ArrowUpRight size={16} aria-hidden /></a>
          </div>
        </div>
      </section>

      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: "Hayai Sushi", url: SITE.url, inLanguage: "nl-NL" }} />
    </>
  );
}
