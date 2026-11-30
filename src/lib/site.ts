/** Globale site-instellingen. Alleen geverifieerde gegevens (bron in commentaar). */
export const SITE = {
  name: "Hayai Sushi",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
  officialUrl: "https://www.hayaisushi.nl",
  // Bron: footer en homepage hayaisushi.nl, gecontroleerd 30-11-2026
  appStore: "https://apps.apple.com/nl/app/hayai-sushi/id1579532286",
  playStore: "https://play.google.com/store/apps/details?id=deliverix.appdlx.hayaisushi_nl",
  instagram: "https://www.instagram.com/hayaisushi.nl/",
  facebook: "https://www.facebook.com/hayaisushi.nl",
  // Bron: hayaisushi.nl/franchise
  franchiseEmail: "info@hayaisushi.nl",
  // Bron: hayaisushi.nl/jobs
  jobsEmail: "jobs@hayaisushi.nl",
  official: {
    allergens: "https://www.hayaisushi.nl/allergenen",
    terms: "https://www.hayaisushi.nl/terms",
    privacy: "https://www.hayaisushi.nl/privacy",
    cookies: "https://www.hayaisushi.nl/cookies",
    franchise: "https://www.hayaisushi.nl/franchise",
    jobs: "https://www.hayaisushi.nl/jobs",
    catering: "https://www.hayaisushi.nl/catering",
    contact: "https://www.hayaisushi.nl/contact",
    account: "https://www.hayaisushi.nl/customer/new",
    freeRolls: "https://gratis.hayaisushi.nl",
  },
} as const;

export const PROTOTYPE_NOTICE =
  "Schoolprototype (HvA Smart Media Production). Bestellen en betalen gebeurt in de officiële Hayai Sushi-bestelomgeving.";
