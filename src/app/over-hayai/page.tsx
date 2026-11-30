import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/InfoPage";
import { categories, locations, menuProducts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Over Hayai Sushi",
  description: "Hayai Sushi begon in 2016 in Den Haag en werkt sinds 2018 met franchisenemers. Sushi, poké bowls en sushiboxen, bezorgd of afgehaald bij 29 vestigingen.",
  alternates: { canonical: "/over-hayai" },
};

export default function AboutPage() {
  const cities = [...new Set(locations.map((l) => l.city))];
  return (
    <InfoPage
      eyebrow="Over Hayai Sushi"
      title={<>Hayai betekent <span className="text-rood">snel.</span></>}
      intro={<p>Een Nederlandse sushiketen voor bezorgen en afhalen. Hieronder alleen wat Hayai Sushi zelf publiceert — geen verzonnen oprichtersverhaal.</p>}
      source={{ href: "https://www.hayaisushi.nl/franchise", label: "hayaisushi.nl/franchise en homepage", checkedAt: "30 november 2026" }}
    >
      <dl className="not-prose grid gap-px overflow-hidden rounded-[12px] bg-nori/10 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["2016", "Eerste vestiging in Den Haag"],
          ["2018", "Start franchiseformule"],
          [String(locations.length), "Vestigingen op hayaisushi.nl"],
          [String(menuProducts.length), `Gerechten en dranken in ${categories.length} categorieën`],
        ].map(([n, l]) => (
          <div key={l} className="bg-rijst p-6">
            <dt className="text-5xl font-black tracking-tight">{n}</dt>
            <dd className="mt-2 text-sm font-semibold text-grijs">{l}</dd>
          </div>
        ))}
      </dl>

      <h2>Wat Hayai belooft</h2>
      <p>Op de eigen website omschrijft Hayai Sushi zich met: “Gewoon de beste ingrediënten”, “Elke dag verse vis, elke dag verse groenten” en “Altijd de voordeligste sushi!”. Dit zijn merkclaims van Hayai Sushi; ze zijn niet door ons of een onafhankelijke partij getoetst.</p>

      <h2>Het aanbod</h2>
      <p>Van poké bowls en sushiboxen tot nigiri, sashimi, uramaki, speciale rolls, crispy rolls, temaki, futo maki en bites. Met vegetarische boxen en de opties ‘Samen tegen verspilling’ (geen stokjes, sojasaus of wasabi meesturen).</p>
      <p><Link href="/menu">Bekijk het volledige menu</Link>.</p>

      <h2>Waar</h2>
      <p>Vestigingen in {cities.slice(0, -1).join(", ")} en {cities.at(-1)}. <Link href="/vestigingen">Vind je vestiging</Link>.</p>

      <h2>Een franchiseformule</h2>
      <p>Volgens de franchisepagina zorgt Hayai als franchisegever onder meer voor marketing, een geïntegreerd kassasysteem, website &amp; app, centrale inkoop &amp; logistiek, productontwikkeling en operationele coaching. <Link href="/franchise">Meer over franchise</Link>.</p>
    </InfoPage>
  );
}
