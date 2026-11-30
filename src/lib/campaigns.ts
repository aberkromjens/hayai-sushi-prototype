/**
 * SEA-landingspagina's (WK4 — Freek). Elke pagina voldoet aan de 5 eisen uit de les:
 * 1 kop herhaalt de advertentiebelofte · 2 in één zin wat Hayai doet · 3 aanbod mét geverifieerde prijs
 * 4 één CTA zichtbaar zonder scrollen · 5 snel op mobiel (geen GSAP, geen zware media boven de vouw).
 */
export type Campaign = {
  slug: string;
  adGroup: string;
  headline: string;
  oneLiner: string;
  productIds: string[];
  offerLabel: string;
  mode?: "bezorgen" | "afhalen";
  showPromotion?: boolean;
  title: string;
  description: string;
};

export const CAMPAIGNS: Campaign[] = [
  {
    slug: "sushi-bezorgen",
    adGroup: "Sushi bezorgen",
    headline: "Verse sushi, bezorgd bij jou thuis.",
    oneLiner: "Hayai Sushi bezorgt sushi, poké bowls en sushiboxen vanuit 29 vestigingen in Nederland.",
    productIds: ["california-roll", "sushi-for-one", "maki-mix", "supreme-box"],
    offerLabel: "Populaire keuzes van de menukaart",
    mode: "bezorgen",
    title: "Sushi laten bezorgen",
    description: "Sushi laten bezorgen bij Hayai Sushi: kies je vestiging en bestel direct.",
  },
  {
    slug: "sushi-afhalen",
    adGroup: "Sushi afhalen",
    headline: "Sushi afhalen? Bestel vooruit.",
    oneLiner: "Bestel online bij een van de 29 Hayai Sushi-vestigingen en haal je sushi zelf op.",
    productIds: ["maki-mix", "california-roll", "sushi-for-one", "flamed-for-one"],
    offerLabel: "Snel klaar om mee te nemen",
    mode: "afhalen",
    title: "Sushi afhalen",
    description: "Sushi afhalen bij Hayai Sushi: bestel online en haal op bij je vestiging.",
  },
  {
    slug: "pokebowl-bestellen",
    adGroup: "Pokébowls",
    headline: "Poké bowl bestellen.",
    oneLiner: "Poké bowls met sushirijst, toppings als zalm, tonijn, kip of tofu en saus — bezorgd of om af te halen.",
    productIds: ["poke-grilled-salmon", "poke-veggie", "poke-spicy-tuna", "poke-teriyaki-chicken"],
    offerLabel: "Poké bowls",
    title: "Poké bowl bestellen",
    description: "Poké bowl bestellen bij Hayai Sushi. Bekijk alle poké bowls met prijzen en bestel bij jouw vestiging.",
  },
  {
    slug: "sushi-deals",
    adGroup: "Sushi deals",
    headline: "Sushi deals bij Hayai.",
    oneLiner: "Actuele acties van Hayai Sushi, met de originele voorwaarden.",
    productIds: ["supreme-box", "crispy-box", "studenten-surprise-box", "ebi-sensation-box"],
    offerLabel: "Boxen in de actie (prijs volgens menukaart)",
    showPromotion: true,
    title: "Sushi deals",
    description: "Sushi deals van Hayai Sushi: gratis rolls en boxacties, met de originele actievoorwaarden.",
  },
];
