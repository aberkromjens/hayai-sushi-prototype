/**
 * Ketenbrede acties — handmatig overgenomen van de officiële bron, met einddatum.
 * Een actie verdwijnt automatisch van de site zodra `validUntil` voorbij is.
 */
export type Promotion = {
  id: string;
  title: string;
  subtitle: string;
  conditions: string[];
  rolls?: { name: string; productId: string }[];
  tiers?: { spend: number; freeRolls: number }[];
  validUntil: string; // inclusief, YYYY-MM-DD (Europe/Amsterdam)
  onlyVia: string;
  source: string;
  checkedAt: string;
};

export const PROMOTIONS: Promotion[] = [
  {
    id: "gratis-rolls",
    title: "Tot 3 gratis rolls",
    subtitle: "Bij elke €15 besteding een gratis roll t.w.v. €8,50.",
    rolls: [
      { name: "California roll", productId: "california-roll" },
      { name: "Crispy Mayo roll", productId: "crispy-mayo-roll" },
      { name: "Tempura Ebi roll", productId: "tempura-ebi-roll" },
      { name: "Vegetarian roll", productId: "vegetarian-roll" },
    ],
    tiers: [
      { spend: 15, freeRolls: 1 },
      { spend: 30, freeRolls: 2 },
      { spend: 45, freeRolls: 3 },
    ],
    conditions: [
      "Je geeft je roll-keuzes aan via de selectievelden bij het afrekenen op www.hayaisushi.nl.",
      "Tijdelijke actie, loopt t/m 30-11-2026 en is alleen geldig via www.hayaisushi.nl.",
      "Max. 3 gratis rollen per bestelling, adres, huishouden, etc.",
      "Feestdagen zijn uitgezonderd van deze actie.",
    ],
    validUntil: "2026-11-30",
    onlyVia: "www.hayaisushi.nl",
    source: "https://gratis.hayaisushi.nl",
    checkedAt: "2026-11-30",
  },
];

/** Datum (YYYY-MM-DD) in Nederlandse tijd. */
export function todayInAmsterdam(date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Amsterdam" }).format(date);
}

export function isPromotionActive(p: Promotion, date = new Date()) {
  return todayInAmsterdam(date) <= p.validUntil;
}

export function freeRollsFor(subtotal: number, p: Promotion) {
  return (p.tiers ?? []).reduce((n, t) => (subtotal >= t.spend ? t.freeRolls : n), 0);
}

/**
 * Campagneboxen zoals getoond in de homepage-slider van hayaisushi.nl (30-11-2026).
 * Inhoud letterlijk volgens de slider; productkoppeling alleen waar de inhoud
 * 1-op-1 overeenkomt met de menukaart.
 */
export const CAMPAIGN_BOXES = [
  {
    id: "tasty-four",
    title: "The Tasty Four",
    tagline: "Vier favorieten, puur genieten",
    contents: ["Ebi tempura roll", "Yakitori roll", "Hayai roll", "Tuna salad roll"],
    productId: "supreme-box", // menukaart: 8× Ebi tempura, Yakitori, Hayai, Tuna salad roll
  },
  {
    id: "dit-wil-je-proeven",
    title: "Dit wil je proeven",
    tagline: "De smaak van perfectie",
    contents: ["Flamed nigiri", "Flamed salmon roll", "Flamed tuna ebi roll", "Zalm tataki", "Maki zalm & komkommer"],
    productId: "flamed-lovers-box", // menukaart: flamed nigiri, zalm- & komkommermaki, flamed salmon/tuna ebi roll, zalm tataki
  },
] as const;
