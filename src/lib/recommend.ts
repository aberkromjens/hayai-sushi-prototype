/**
 * Content-based aanbevelingsprototype (WK3 — aanbevelingssystemen).
 *
 * LET OP: dit is een rule-based model op basis van productkenmerken die op de
 * officiële menukaart staan. Het is GEEN getraind machine-learningmodel en het
 * gebruikt GEEN klant- of bestelgegevens.
 *
 * Score = 0,45 · Jaccard(ingrediëntkenmerken)
 *       + 0,25 · zelfde producttype
 *       + 0,15 · prijsnabijheid
 *       + 0,15 · zelfde menucategorie
 *
 * Harde regel: allergenenfilters gaan altijd vóór aanbevelingen. Producten
 * zonder allergeneninformatie worden bij een actief filter nooit aanbevolen.
 */
import type { Product } from "./content";
import { primaryCategory } from "./content";

export type Feature =
  | "zalm" | "tonijn" | "garnaal" | "kip" | "krab" | "paling" | "tofu" | "ei"
  | "avocado" | "komkommer" | "crispy" | "spicy" | "flamed" | "teriyaki" | "mayo" | "roomkaas" | "vega";

const FEATURE_RULES: [Feature, RegExp][] = [
  ["zalm", /\b(zalm|salmon|sake)\b/i],
  ["tonijn", /\b(tonijn|tuna|maguro|tekka)\b/i],
  ["garnaal", /\b(garna(a)?l(en)?|ebi|shrimp)\b/i],
  ["kip", /\b(kip|chicken|yakitori|karaage)\b/i],
  ["krab", /\b(krab(stick)?|kani|surimi|crab)\b/i],
  ["paling", /\b(paling|unagi)\b/i],
  ["tofu", /\b(tofu|inari)\b/i],
  ["ei", /\b(ei|omelet|tamago)\b/i],
  ["avocado", /\bavocado\b/i],
  ["komkommer", /\b(komkommer|kappa)\b/i],
  ["crispy", /\b(crispy|crunchy|tempura|gefrituurd\w*|krokant\w*|gebakken)\b/i],
  ["spicy", /\b(spicy|pittig\w*|chili)\b/i],
  ["flamed", /\b(flamed|geflambeerd\w*)\b/i],
  ["teriyaki", /\bteriyaki\w*\b/i],
  ["mayo", /\b(mayo\w*|mayonaise)\b/i],
  ["roomkaas", /\b(roomkaas|philadelphia|cheese)\b/i],
];

export const FEATURE_LABEL: Record<Feature, string> = {
  zalm: "zalm", tonijn: "tonijn", garnaal: "garnaal", kip: "kip", krab: "krab", paling: "paling",
  tofu: "tofu", ei: "ei", avocado: "avocado", komkommer: "komkommer", crispy: "crispy/tempura",
  spicy: "spicy", flamed: "geflambeerd", teriyaki: "teriyaki", mayo: "mayo", roomkaas: "roomkaas", vega: "vegetarisch",
};

/** Voorkeuren die een bezoeker zelf kan aanzetten (expliciete input, geen tracking). */
export const PREFERENCE_FEATURES: Feature[] = ["zalm", "tonijn", "garnaal", "kip", "vega", "crispy", "spicy", "flamed"];

export function features(p: Product): Set<Feature> {
  const text = [p.name, ...p.description].join(" ");
  const f = new Set<Feature>();
  for (const [k, re] of FEATURE_RULES) if (re.test(text)) f.add(k);
  // Alleen expliciet als vegetarisch benoemd op de bron — nooit afgeleid uit ontbrekende allergenen.
  const isVega =
    p.categories.includes("Vegetarische boxen") ||
    /\b(vega\w*|veggie|vegetari\w*|yasai|yassai)\b/i.test(p.name) ||
    p.description.some((l) => /^vegetarisch$/i.test(l));
  if (isVega) f.add("vega");
  return f;
}

export type ProductType = "bowl" | "box" | "roll" | "nigiri" | "sashimi" | "maki" | "handroll" | "sandwich" | "bite" | "other";

export function productType(p: Product): ProductType {
  const c = primaryCategory(p);
  if (c === "Poké Bowls") return "bowl";
  if (/box/i.test(c)) return "box";
  if (["Uramaki", "Speciale Rolls", "Crispy rolls", "Futo Maki"].includes(c)) return "roll";
  if (c === "Nigiri") return "nigiri";
  if (c === "Sashimi") return "sashimi";
  if (c === "Hosomaki") return "maki";
  if (c === "Temaki") return "handroll";
  if (c === "Sushi Sandwich") return "sandwich";
  if (c === "Bites") return "bite";
  return "other";
}

const NON_RECOMMENDABLE = new Set(["Extra's", "Drankjes", "Ben & Jerry's 100ml", "Ben & Jerry's 465ml", "Tegen verspilling"]);
export const isRecommendable = (p: Product) => !p.categories.some((c) => NON_RECOMMENDABLE.has(c));

function jaccard<T>(a: Set<T>, b: Set<T>) {
  if (!a.size && !b.size) return 0;
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  return inter / (a.size + b.size - inter);
}

/** Bevat het product een uitgesloten allergeen — of is dat onbekend? */
export function failsAllergenFilter(p: Product, excluded: string[]) {
  if (!excluded.length) return false;
  if (p.allergenStatus === "unknown") return true; // onbekend = niet aanbevelen
  return p.allergens.some((a) => excluded.includes(a));
}

export type Recommendation = { product: Product; score: number; reasons: string[] };

export function recommendSimilar(
  base: Product,
  pool: Product[],
  opts: { limit?: number; excludedAllergens?: string[]; locationSlug?: string | null } = {},
): Recommendation[] {
  const { limit = 4, excludedAllergens = [], locationSlug } = opts;
  const fb = features(base);
  const tb = productType(base);
  const cb = primaryCategory(base);
  const pb = base.priceMin ?? 0;

  return pool
    .filter((p) => p.id !== base.id && isRecommendable(p))
    .filter((p) => !failsAllergenFilter(p, excludedAllergens))
    .filter((p) => !locationSlug || p.availableAt.includes(locationSlug))
    .map((p) => {
      const fp = features(p);
      const sim = jaccard(fb, fp);
      const sameType = productType(p) === tb ? 1 : 0;
      const pp = p.priceMin ?? 0;
      const priceSim = pb && pp ? 1 - Math.min(1, Math.abs(pp - pb) / Math.max(pp, pb)) : 0;
      const sameCat = primaryCategory(p) === cb ? 1 : 0;
      const score = 0.45 * sim + 0.25 * sameType + 0.15 * priceSim + 0.15 * sameCat;

      const shared = [...fb].filter((x) => fp.has(x)).slice(0, 3).map((x) => FEATURE_LABEL[x]);
      const reasons: string[] = [];
      if (shared.length) reasons.push(`Ook met ${shared.join(", ")}`);
      if (sameType) reasons.push(`Ook ${typeLabel(tb)}`);
      if (priceSim > 0.85) reasons.push("Vergelijkbare prijs");
      return { product: p, score, reasons };
    })
    .sort((a, b) => b.score - a.score || a.product.name.localeCompare(b.product.name))
    .slice(0, limit);
}

/** Rangschikken op expliciet gekozen voorkeuren (menu-pagina). */
export function preferenceScore(p: Product, prefs: Feature[]) {
  if (!prefs.length) return 0;
  const f = features(p);
  return prefs.filter((x) => f.has(x)).length / prefs.length;
}

export function typeLabel(t: ProductType) {
  return {
    bowl: "een poké bowl", box: "een box", roll: "een roll", nigiri: "nigiri", sashimi: "sashimi", maki: "maki",
    handroll: "een handroll", sandwich: "een sushi sandwich", bite: "een bite", other: "uit dit menu",
  }[t];
}
