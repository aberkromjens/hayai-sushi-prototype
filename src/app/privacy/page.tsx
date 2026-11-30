import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacyverklaring", alternates: { canonical: "/privacy" } };

export default function Page() {
  return (
    <LegalPage
      title="Privacyverklaring."
      href="https://www.hayaisushi.nl/privacy"
      points={[
        "Deliverix en de vestiging waar je bestelt zijn verantwoordelijk voor het verwerken van je persoonsgegevens.",
        "Bij een bestelling worden o.a. naam, adres, telefoonnummer, e-mailadres, IP-adres en (optioneel) GPS-locatie verwerkt.",
        "Online betalingen (bijv. iDEAL of creditcard) worden verwerkt door Mollie.",
        "E-mails worden verstuurd via Amazon SES; pushberichten via OneSignal. Nieuwsbrieven (1 tot 4 keer per maand) alleen als je je aanmeldt; afmelden kan altijd.",
        "Dit prototype zelf verwerkt geen persoonsgegevens: de winkelmand staat alleen in je eigen browser (localStorage) en je locatie wordt niet opgeslagen of verstuurd.",
      ]}
    />
  );
}
