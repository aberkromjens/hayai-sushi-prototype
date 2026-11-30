/**
 * Centrale contentlaag.
 * Alle data komt uit src/content/*.json (gegenereerd door scripts/sync-content.mjs
 * vanaf hayaisushi.nl) of uit handmatig gecontroleerde TS-bestanden met bron-URL.
 *
 * CMS-klaar: vervang deze functies door calls naar een (headless) CMS of de
 * Deliverix-API; componenten hoeven dan niet te veranderen.
 */
import locationsJson from "@/content/locations.json";
import productsJson from "@/content/products.json";

export type DayKey = "ma" | "di" | "wo" | "do" | "vr" | "za" | "zo";
export type Hours = Partial<Record<DayKey, string>>;

export type Location = {
  slug: string;
  name: string;
  title: string;
  street: string;
  postalCode: string | null;
  city: string;
  phone: string;
  email: string;
  kvk: string;
  lat: number;
  lng: number;
  hours: { delivery?: Hours; takeaway?: Hours };
  orderUrl: string;
  source: { url: string; menuUrl: string; checkedAt: string };
};

export type AllergenStatus = "listed" | "varies" | "unknown";

type RawProduct = {
  id: string;
  name: string;
  categories: string[];
  description: string[];
  pieces: number | null;
  unit: string | null;
  choices: string | null;
  image: string | null;
  imageSmall: string | null;
  allergens: string[];
  allergenStatus: AllergenStatus;
  allergensByLocation?: Record<string, string[]>;
  price: number;
  priceOverrides?: Record<string, number>;
  notAt: string[];
};

export type Product = RawProduct & {
  priceByLocation: Record<string, number>;
  priceMin: number | null;
  priceMax: number | null;
  availableAt: string[];
};

export type LocationDeal = { title: string; text: string; productId: string | null; productName: string | null };

export const CONTENT_CHECKED_AT: string = productsJson.checkedAt;
export const PRODUCTS_SOURCE: string = productsJson.source;
export const ALLERGEN_LABELS: Record<string, string> = productsJson.allergenLabels;

export const locations = locationsJson.locations as Location[];
const ALL_SLUGS = locations.map((l) => l.slug);

/** Compacte JSON (standaardprijs + afwijkingen) uitklappen naar prijs per vestiging. */
export const products: Product[] = (productsJson.products as RawProduct[]).map((p) => {
  const availableAt = ALL_SLUGS.filter((s) => !p.notAt.includes(s));
  const priceByLocation = Object.fromEntries(availableAt.map((s) => [s, p.priceOverrides?.[s] ?? p.price]));
  const prices = Object.values(priceByLocation);
  return {
    ...p,
    availableAt,
    priceByLocation,
    priceMin: prices.length ? Math.min(...prices) : null,
    priceMax: prices.length ? Math.max(...prices) : null,
  };
});

/** Categorieën in de volgorde van de officiële menukaart. */
export const CATEGORY_ORDER = [
  "Poké Bowls",
  "Speciale Boxen",
  "Sushi boxen",
  "Vegetarische boxen",
  "Nigiri",
  "Sashimi",
  "Hosomaki",
  "Uramaki",
  "Speciale Rolls",
  "Crispy rolls",
  "Temaki",
  "Futo Maki",
  "Sushi Sandwich",
  "Bites",
  "Extra's",
  "Drankjes",
  "Ben & Jerry's 100ml",
  "Ben & Jerry's 465ml",
] as const;

/** Opties die de officiële site als "Tegen verspilling" aanbiedt; geen gerechten. */
export const WASTE_OPTIONS_CATEGORY = "Tegen verspilling";

export const menuProducts = products.filter((p) => !p.categories.includes(WASTE_OPTIONS_CATEGORY));
export const wasteOptions = products.filter((p) => p.categories.includes(WASTE_OPTIONS_CATEGORY));

export const categories = CATEGORY_ORDER.filter((c) => menuProducts.some((p) => p.categories.includes(c)));

export const categorySlug = (c: string) =>
  c.toLowerCase().replace(/&/g, "en").replace(/'/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}
export function getLocation(slug: string) {
  return locations.find((l) => l.slug === slug);
}
export function productsInCategory(c: string) {
  return menuProducts.filter((p) => p.categories.includes(c));
}
export function priceAt(p: Product, slug?: string | null): number | null {
  if (slug) return p.priceByLocation[slug] ?? null;
  return p.priceMin;
}
export function primaryCategory(p: Product) {
  return CATEGORY_ORDER.find((c) => p.categories.includes(c)) ?? p.categories[0];
}
