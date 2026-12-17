"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { ALLERGEN_LABELS, categories, categorySlug, locations, menuProducts, primaryCategory, type Product } from "@/lib/content";
import { FEATURE_LABEL, PREFERENCE_FEATURES, failsAllergenFilter, preferenceScore, type Feature } from "@/lib/recommend";
import { useAllergenFilter } from "@/lib/useAllergenFilter";
import { useCart } from "./cart/CartProvider";
import { ProductCard } from "./ui";

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const ALLERGENS = Object.keys(ALLERGEN_LABELS).filter((a) => menuProducts.some((p) => p.allergens.includes(a)));

export function MenuExplorer() {
  const params = useSearchParams();
  const router = useRouter();
  const initialCat = categories.find((c) => categorySlug(c) === params.get("categorie")) ?? null;
  const [cat, setCat] = useState<string | null>(initialCat);
  const [q, setQ] = useState(params.get("q") ?? "");
  const [prefs, setPrefs] = useState<Feature[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const { excluded, toggle, clear } = useAllergenFilter();
  const { location, setLocation } = useCart();

  useEffect(() => {
    const sp = new URLSearchParams();
    if (cat) sp.set("categorie", categorySlug(cat));
    if (q) sp.set("q", q);
    router.replace(`/menu${sp.size ? `?${sp}` : ""}`, { scroll: false });
  }, [cat, q, router]);

  const { visible, hiddenUnknown, hiddenAllergen } = useMemo(() => {
    const nq = norm(q.trim());
    let hiddenUnknown = 0, hiddenAllergen = 0;
    const visible = menuProducts.filter((p) => {
      if (cat && !p.categories.includes(cat)) return false;
      if (nq && !norm([p.name, ...p.description].join(" ")).includes(nq)) return false;
      if (failsAllergenFilter(p, excluded)) {
        if (p.allergenStatus === "unknown") hiddenUnknown++;
        else hiddenAllergen++;
        return false;
      }
      return true;
    });
    return { visible, hiddenUnknown, hiddenAllergen };
  }, [q, cat, excluded]);

  const ranked = useMemo(
    () =>
      prefs.length
        ? [...visible].map((p) => ({ p, s: preferenceScore(p, prefs) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s).map((x) => x.p)
        : null,
    [visible, prefs],
  );

  const grouped = useMemo(() => {
    const out: { cat: string; items: Product[] }[] = [];
    for (const c of categories) {
      const items = visible.filter((p) => primaryCategory(p) === c || (cat === c && p.categories.includes(c)));
      if (items.length) out.push({ cat: c, items });
    }
    return out;
  }, [visible, cat]);

  const activeFilterCount = excluded.length + prefs.length;

  return (
    <div>
      {/* Bedieningsbalk */}
      <div className="sticky top-16 z-30 -mx-5 border-b border-nori/10 bg-rijst/95 px-5 py-3 backdrop-blur-md sm:-mx-8 sm:px-8 lg:top-[72px] lg:-mx-12 lg:px-12">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Zoek een gerecht</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-grijs" size={18} aria-hidden />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value.slice(0, 60))} placeholder="Zoek een gerecht of ingrediënt — bijv. zalm, ebi, poké" className="field pl-11" />
          </label>
          <label className="md:w-64">
            <span className="sr-only">Prijzen tonen voor vestiging</span>
            <select value={location ?? ""} onChange={(e) => setLocation(e.target.value || null)} className="field appearance-none">
              <option value="">Prijzen: alle vestigingen</option>
              {locations.map((l) => (
                <option key={l.slug} value={l.slug}>Prijzen: Hayai {l.name}</option>
              ))}
            </select>
          </label>
          <button type="button" className="btn btn-ghost" aria-expanded={showFilters} aria-controls="menu-filters" onClick={() => setShowFilters((s) => !s)}>
            <SlidersHorizontal size={18} aria-hidden /> Filters{activeFilterCount ? ` (${activeFilterCount})` : ""}
          </button>
        </div>
        <div className="no-scrollbar -mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-1" role="toolbar" aria-label="Categorieën">
          <button className="chip shrink-0" aria-pressed={cat === null} onClick={() => setCat(null)}>Alles</button>
          {categories.map((c) => (
            <button key={c} className="chip shrink-0" aria-pressed={cat === c} onClick={() => setCat(cat === c ? null : c)}>{c}</button>
          ))}
        </div>
      </div>

      {showFilters && (
        <div id="menu-filters" className="mt-6 grid gap-8 rounded-[12px] bg-white p-6 lg:grid-cols-2">
          <fieldset>
            <legend className="text-lg font-black">Waar heb je zin in?</legend>
            <p className="mt-1 text-sm text-grijs">Gerechten met jouw keuzes komen bovenaan. Op basis van de ingrediënten op de menukaart.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {PREFERENCE_FEATURES.map((f) => (
                <button key={f} className="chip" aria-pressed={prefs.includes(f)} onClick={() => setPrefs((p) => (p.includes(f) ? p.filter((x) => x !== f) : [...p, f]))}>
                  {FEATURE_LABEL[f]}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="text-lg font-black">Verberg gerechten met…</legend>
            <p className="mt-1 text-sm text-grijs">Op basis van de allergeneninformatie van hayaisushi.nl. Gerechten zonder allergeneninformatie worden bij een actief filter ook verborgen.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {ALLERGENS.map((a) => (
                <button key={a} className="chip chip-danger" aria-pressed={excluded.includes(a)} onClick={() => toggle(a)}>
                  {ALLERGEN_LABELS[a]}
                </button>
              ))}
            </div>
            {excluded.length > 0 && (
              <button className="mt-3 inline-flex items-center gap-1 text-sm font-semibold underline" onClick={clear}>
                <X size={14} aria-hidden /> Allergenenfilter wissen
              </button>
            )}
          </fieldset>
          <p className="rounded-[12px] bg-rijst p-4 text-sm lg:col-span-2">
            <strong>Let op bij allergieën:</strong> dit filter gebruikt de allergenen zoals vermeld op hayaisushi.nl. Kruisbesmetting in de keuken is niet vermeld. Heb je een (ernstige) allergie? Neem vóór het bestellen contact op met de vestiging.
          </p>
        </div>
      )}

      <p className="mt-6 text-sm text-grijs" aria-live="polite">
        {(ranked ?? visible).length} gerechten
        {cat ? ` in ${cat}` : ""}
        {hiddenAllergen ? ` · ${hiddenAllergen} verborgen door je allergenenfilter` : ""}
        {hiddenUnknown ? ` · ${hiddenUnknown} verborgen omdat allergeneninformatie ontbreekt` : ""}
        {location ? ` · prijzen van Hayai ${locations.find((l) => l.slug === location)?.name}` : " · zonder vestiging tonen we de laagste prijs"}
      </p>

      {ranked ? (
        <section aria-labelledby="pref-title" className="mt-8">
          <h2 id="pref-title" className="display-x text-[clamp(2.6rem,5vw,4.5rem)]">Misschien iets voor jou</h2>
          <p className="mt-1 text-sm text-grijs">Gesorteerd op overeenkomst met: {prefs.map((p) => FEATURE_LABEL[p]).join(", ")}.</p>
          <Grid items={ranked} location={location} />
          {ranked.length === 0 && <Empty />}
        </section>
      ) : grouped.length ? (
        grouped.map((g) => (
          <section key={g.cat} aria-labelledby={`cat-${categorySlug(g.cat)}`} className="mt-20 scroll-mt-40">
            <div className="flex items-end gap-4 border-b-2 border-nori pb-3">
              <span className="tech pb-2 text-rood">{String(categories.indexOf(g.cat as (typeof categories)[number]) + 1).padStart(2, "0")}</span>
              <h2 id={`cat-${categorySlug(g.cat)}`} className="display-x text-[clamp(3rem,7vw,6.5rem)]">{g.cat}</h2>
              <span className="tech ml-auto pb-2 text-grijs">{g.items.length} gerechten</span>
            </div>
            <Grid items={g.items} location={location} />
          </section>
        ))
      ) : (
        <Empty />
      )}
    </div>
  );
}

function Grid({ items, location }: { items: Product[]; location: string | null }) {
  return (
    <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-14 min-[460px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((p, i) => (
        <ProductCard key={p.id} product={p} location={location} index={i} />
      ))}
    </div>
  );
}

function Empty() {
  return <p className="mt-10 rounded-[12px] bg-white p-8 text-lg font-semibold">Geen gerechten gevonden. Pas je zoekterm of filters aan.</p>;
}
