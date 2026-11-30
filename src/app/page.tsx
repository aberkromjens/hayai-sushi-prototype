import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Leaf, Smartphone, Timer, Wallet } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { ArtOfTheRoll, type ArtRollView } from "@/components/home/ArtOfTheRoll";
import { LocationFinder } from "@/components/LocationFinder";
import { PromotionBlock } from "@/components/PromotionBlock";
import { BrushRing, JsonLd } from "@/components/ui";
import { ART_ROLLS } from "@/lib/rolls";
import { categories, categorySlug, getProduct, locations, productsInCategory } from "@/lib/content";
import { dealSummary } from "@/lib/deals";
import { CAMPAIGN_BOXES } from "@/lib/promotions";
import { formatPrice, splitIngredients } from "@/lib/format";
import { SITE } from "@/lib/site";

export default function Home() {
  const heroProduct = getProduct("california-roll")!;
  const rolls: ArtRollView[] = ART_ROLLS.map((r) => ({
    id: r.product.id,
    name: r.product.name,
    pieces: r.product.pieces,
    priceMin: r.product.priceMin,
    priceMax: r.product.priceMax,
    image: r.product.image!,
    ingredientGroups: r.product.description.map((line) => {
      const m = line.match(/^(Binnenkant|Buitenkant):/i);
      return { label: m ? m[1] : null, items: splitIngredients(line) };
    }),
    tint: r.tint,
    tintName: r.tintName,
    ghost: r.ghost,
    availableCount: r.product.availableAt.length,
  }));

  const categoryTiles = categories
    .filter((c) => !["Extra's", "Drankjes", "Ben & Jerry's 100ml", "Ben & Jerry's 465ml"].includes(c))
    .map((c) => {
      const items = productsInCategory(c);
      return { name: c, count: items.length, image: items.find((p) => p.image)?.image ?? null, example: items.slice(0, 3).map((p) => p.name) };
    });

  const deals = dealSummary().slice(0, 5);

  return (
    <>
      <Hero product={heroProduct} locationCount={locations.length} />
      <ArtOfTheRoll rolls={rolls} totalLocations={locations.length} />

      {/* 04 — Explore the menu */}
      <section id="menu-ontdekken" aria-labelledby="menu-title" className="py-24 lg:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-knop">Het menu</p>
              <h2 id="menu-title" className="mt-4 text-[clamp(2.6rem,6vw,5rem)]">Kies je favorieten.</h2>
            </div>
            <p className="max-w-md text-grijs">
              Bekijk het hele menu zonder eerst een vestiging te kiezen. Prijzen en beschikbaarheid kunnen per vestiging verschillen.
            </p>
          </div>

          <ul className="mt-12 border-t border-nori/15">
            {categoryTiles.map((c, i) => (
              <li key={c.name} className="group relative border-b border-nori/15">
                <Link href={`/menu?categorie=${categorySlug(c.name)}`} className="grid grid-cols-[auto_1fr_auto] items-center gap-4 py-5 sm:gap-8 sm:py-6">
                  <span className="w-8 text-sm font-semibold tabular-nums text-grijs">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block text-[clamp(1.8rem,4.4vw,3.6rem)] font-black leading-none tracking-tight transition-transform duration-500 ease-[var(--ease-hayai)] group-hover:translate-x-3">
                      {c.name}
                    </span>
                    <span className="mt-1 block text-sm text-grijs">{c.count} gerechten · o.a. {c.example.join(", ")}</span>
                  </span>
                  <span className="flex items-center gap-4">
                    {c.image && (
                      <span className="relative hidden h-16 w-24 overflow-hidden rounded-[10px] bg-nori sm:block lg:h-20 lg:w-32">
                        <Image src={c.image} alt="" fill sizes="128px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                      </span>
                    )}
                    <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1 group-hover:text-knop" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/menu" className="btn btn-dark mt-10">Bekijk het volledige menu <ArrowRight size={18} aria-hidden /></Link>
        </div>
      </section>

      {/* 05 — Current deals */}
      <section aria-labelledby="deals-title" className="bg-white py-24 lg:py-32">
        <div className="container-x">
          <p className="eyebrow text-knop">Acties</p>
          <h2 id="deals-title" className="mt-4 text-[clamp(2.6rem,6vw,5rem)]">Deals zonder kleine lettertjes.</h2>
          <p className="mt-4 max-w-xl text-grijs">Alleen acties die we op hayaisushi.nl hebben gecontroleerd, met de originele voorwaarden.</p>

          <div className="mt-12"><PromotionBlock /></div>

          <div className="mt-16 grid gap-10 lg:grid-cols-2">
            <div>
              <h3 className="text-2xl font-black">Boxacties op de menukaart</h3>
              <p className="mt-2 text-sm text-grijs">Zoals vermeld in het blok ‘Acties’ op de menukaart van de vestigingen. Kan per dag en per vestiging wijzigen.</p>
              <ul className="mt-6 divide-y divide-nori/10 border-y border-nori/10">
                {deals.map((d) => (
                  <li key={d.title + d.text} className="flex items-start justify-between gap-4 py-4">
                    <div>
                      <p className="font-extrabold">{d.productId ? <Link className="link-underline" href={`/menu/${d.productId}`}>{d.title}</Link> : d.title}</p>
                      <p className="text-sm text-grijs">{d.text}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-rijst px-3 py-1 text-xs font-extrabold">{d.locations.length}/{locations.length} vestigingen</span>
                  </li>
                ))}
              </ul>
              <Link href="/acties" className="btn btn-ghost mt-6">Acties per vestiging</Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {CAMPAIGN_BOXES.map((b) => {
                const p = getProduct(b.productId);
                return (
                  <article key={b.id} className="on-dark relative flex flex-col overflow-hidden rounded-[12px] bg-nori p-6 text-white">
                    {p?.image && (
                      <div className="relative -mx-6 -mt-6 mb-5 aspect-[16/10]">
                        <Image src={p.image} alt={`${p.name} — productfoto`} fill sizes="(min-width:1280px) 320px, (min-width:640px) 45vw, 90vw" className="object-cover" />
                      </div>
                    )}
                    <p className="eyebrow text-rood">{b.tagline}</p>
                    <h3 className="mt-2 text-3xl">{b.title}</h3>
                    <p className="mt-3 text-sm text-white/75">In de box: {b.contents.join(", ")}</p>
                    {p && (
                      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                        <span className="font-extrabold">{p.name} · {p.pieces} st. · {formatPrice(p.priceMin)}</span>
                        <Link href={`/menu/${p.id}`} className="btn btn-ghost-light btn-sm" aria-label={`Bekijk ${p.name}`}><ArrowRight size={16} aria-hidden /></Link>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 06 — Find your Hayai */}
      <section aria-labelledby="find-title" className="py-24 lg:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow text-knop">Find your Hayai</p>
            <h2 id="find-title" className="mt-4 text-[clamp(2.6rem,6vw,5rem)]">{locations.length} keer dichtbij.</h2>
            <p className="mt-4 max-w-md text-grijs">
              Zoek je vestiging, zie direct of er nu bezorgd of afgehaald kan worden, en bestel bij die vestiging.
            </p>
          </div>
          <LocationFinder variant="compact" />
        </div>
      </section>

      {/* 07 — Brand experience */}
      <section aria-labelledby="brand-title" className="on-dark relative overflow-hidden bg-nori py-24 text-white lg:py-32">
        <BrushRing className="pointer-events-none absolute -right-40 -top-40 h-[640px] w-[640px] text-rood opacity-20" strokeWidth={5} />
        <div className="container-x relative">
          <p className="eyebrow text-rood">Over Hayai</p>
          <h2 id="brand-title" className="mt-4 max-w-4xl text-[clamp(2.8rem,7vw,6.5rem)]">
            Hayai betekent <span className="text-rood">snel.</span>
          </h2>
          <div className="mt-14 grid gap-px overflow-hidden rounded-[12px] bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Timer, t: "Snel", d: "Bezorgen of afhalen, vanuit vestigingen door heel Nederland." },
              { icon: Leaf, t: "Vers", d: "“Elke dag verse vis, elke dag verse groenten.”" },
              { icon: Wallet, t: "Voordelig", d: "“De voordeligste sushi bestel je bij Hayai Sushi.”" },
              { icon: Smartphone, t: "Makkelijk", d: "Bestel via de website of de Hayai-app, met allergeneninfo per gerecht." },
            ].map(({ icon: Icon, t, d }) => (
              <div key={t} className="bg-nori p-8">
                <Icon className="text-rood" size={28} strokeWidth={2} aria-hidden />
                <h3 className="mt-6 text-3xl">{t}</h3>
                <p className="mt-3 text-white/75">{d}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-col justify-between gap-4 text-sm text-white/60 md:flex-row">
            <p>Sinds 2016 · eerste vestiging in Den Haag · franchise sinds 2018 (bron: hayaisushi.nl/franchise)</p>
            <p>Teksten tussen aanhalingstekens zijn merkclaims van Hayai Sushi, geen onafhankelijk getoetste feiten.</p>
          </div>
          <Link href="/over-hayai" className="btn btn-ghost-light mt-8">Meer over Hayai</Link>
        </div>
      </section>

      {/* 08 — App */}
      <section aria-labelledby="app-title" className="py-24 lg:py-32">
        <div className="container-x grid items-center gap-10 rounded-[12px] bg-white p-8 sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:p-16">
          <div>
            <p className="eyebrow text-knop">Hayai Sushi app</p>
            <h2 id="app-title" className="mt-4 text-[clamp(2.4rem,5vw,4.2rem)]">Download de Hayai app.</h2>
            <p className="mt-4 max-w-md text-lg text-grijs">En bestel met speciale app sushi deals.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={SITE.appStore} target="_blank" rel="noopener noreferrer" className="btn btn-dark" data-event="app_download_click">
                App Store <ArrowUpRight size={16} aria-hidden />
              </a>
              <a href={SITE.playStore} target="_blank" rel="noopener noreferrer" className="btn btn-dark" data-event="app_download_click">
                Google Play <ArrowUpRight size={16} aria-hidden />
              </a>
            </div>
            <p className="mt-4 text-xs text-grijs">Welke app-deals er actueel zijn, staat in de app zelf; die hebben we niet kunnen controleren.</p>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[360px] text-rood">
            <BrushRing className="absolute inset-0 h-full w-full" strokeWidth={8} />
            <div className="absolute inset-[18%] flex items-center justify-center rounded-full bg-nori">
              <Smartphone size={72} className="text-white" strokeWidth={1.5} aria-hidden />
            </div>
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Hayai Sushi",
          url: SITE.url,
          inLanguage: "nl-NL",
        }}
      />
    </>
  );
}
