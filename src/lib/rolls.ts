/**
 * THE ART OF THE ROLL — selectie van vijf bestaande rolls van de officiële menukaart.
 * Naam, ingrediënten, stuks, prijs en foto komen uit products.json (bron: hayaisushi.nl).
 * Hier staat alleen de art direction: accentkleur en compositie per roll.
 */
import { getProduct, type Product } from "./content";

type RollDirection = {
  id: string;
  /** subtiele gloed achter het product — afgeleid van een hoofdingrediënt */
  tint: string;
  tintName: string;
  /** groot achtergrondwoord, alleen decoratief (aria-hidden) */
  ghost: string;
};

const DIRECTION: RollDirection[] = [
  { id: "california-roll", tint: "#f2856d", tintName: "zalm-oranje masago", ghost: "CALI" },
  { id: "hayai-roll", tint: "#e52931", tintName: "Hayai rood", ghost: "HAYAI" },
  { id: "tempura-ebi-roll", tint: "#d99a3d", tintName: "tempura-goud", ghost: "EBI" },
  { id: "flamed-salmon-roll", tint: "#f2856d", tintName: "geflambeerde zalm", ghost: "FLAME" },
  { id: "softshell-dragon-roll", tint: "#6e9a4a", tintName: "avocado-groen", ghost: "DRAGON" },
];

export type ArtRoll = RollDirection & { product: Product };

export const ART_ROLLS: ArtRoll[] = DIRECTION.flatMap((d) => {
  const product = getProduct(d.id);
  // Bestaat het product niet (meer) op de menukaart, dan valt het weg — nooit verzinnen.
  return product && product.image ? [{ ...d, product }] : [];
});
