import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Cookies", alternates: { canonical: "/cookies" } };

export default function Page() {
  return (
    <LegalPage
      title="Cookies."
      href="https://www.hayaisushi.nl/cookies"
      points={[
        "De officiële site gebruikt Google Analytics om bezoeken en prestaties te meten, en functionele cookies (zoals PHPSESSID) om je bestelling tijdelijk op te slaan.",
        "Dit prototype plaatst géén tracking- of marketingcookies. Alleen functionele opslag in je browser (winkelmand, gekozen vestiging, allergenenfilter).",
        "Analytics (GA4 via Google Tag Manager) is voorbereid maar staat uit; het wordt pas actief na toestemming van Hayai Sushi én jouw cookie-consent.",
      ]}
    />
  );
}
