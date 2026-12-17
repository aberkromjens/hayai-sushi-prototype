/**
 * THE ART OF THE ROLL — V2: vijf hoofdstukken, elk met een eigen choreografie.
 * Productdata (naam, ingrediënten, stuks, prijs, foto) komt uit products.json (hayaisushi.nl).
 * Hier staat alleen art direction + een asset-manifest voor toekomstige, goedgekeurde beelden.
 */
import { getProduct, type Product } from "./content";

export type ChapterTheme = "ink" | "red" | "light";
export type SplitMode = "y" | "x" | "grid";

/**
 * Asset-manifest. Zodra (goedgekeurde) bestanden in public/ staan, schakelt de ervaring
 * automatisch om — zie docs/ASSET-LIST.md voor bestandsnamen en Gemini-prompts.
 *  - cutout:   vrijstaande productfoto (transparante WebP/PNG) i.p.v. de officiële foto met donkere achtergrond
 *  - sequence: fotorealistische rotatiereeks (frames), gebruikt in scène 02
 *  - layers:   losse ingrediëntlagen (transparant), gebruikt in scène 03 i.p.v. de fotosegmenten
 */
export type RollAssets = {
  cutout?: string;
  sequence?: { pattern: string; frames: number }; // pattern bevat "{i}" → 001, 002, …
  layers?: { src: string; ingredient: string }[];
};

type Direction = {
  id: string;
  theme: ChapterTheme;
  accent: string;
  align: "left" | "right" | "center";
  split: SplitMode;
  ghost: string;
  /** decoratieve neon-lichtbalken (referentie 03) */
  neon?: boolean;
  assets?: RollAssets;
};

const DIRECTION: Direction[] = [
  { id: "california-roll", theme: "ink", accent: "#f2856d", align: "right", split: "y", ghost: "CALI" },
  { id: "hayai-roll", theme: "red", accent: "#231f20", align: "center", split: "x", ghost: "HAYAI" },
  { id: "tempura-ebi-roll", theme: "light", accent: "#d99a3d", align: "left", split: "grid", ghost: "EBI" },
  { id: "flamed-salmon-roll", theme: "ink", accent: "#e52931", align: "center", split: "y", ghost: "FLAME", neon: true },
  { id: "softshell-dragon-roll", theme: "ink", accent: "#6e9a4a", align: "right", split: "x", ghost: "DRAGON" },
];

export const THEME_BG: Record<ChapterTheme, string> = { ink: "#141112", red: "#c41e26", light: "#f4f2ee" };

export type ArtRoll = Direction & { product: Product };

export const ART_ROLLS: ArtRoll[] = DIRECTION.flatMap((d) => {
  const product = getProduct(d.id);
  // Bestaat het product niet (meer) op de menukaart, dan valt het hoofdstuk weg — nooit verzinnen.
  return product && product.image ? [{ ...d, product }] : [];
});
