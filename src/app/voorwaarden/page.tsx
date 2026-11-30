import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Algemene voorwaarden", alternates: { canonical: "/voorwaarden" } };

export default function Page() {
  return (
    <LegalPage
      title="Algemene voorwaarden."
      href="https://www.hayaisushi.nl/terms"
      updated="laatst bijgewerkt april 2020"
      points={[
        "De voorwaarden gelden voor de relatie tussen Deliverix, het restaurant en klanten die via het Deliverix-platform bestellen.",
        "Elke vestiging is een eigen onderneming met eigen KvK-nummer; die staan in de officiële voorwaarden en op de vestigingspagina's.",
        "Bestellingen en betalingen lopen via de officiële bestelomgeving, niet via dit prototype.",
      ]}
    />
  );
}
