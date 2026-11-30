import type { Metadata } from "next";
import { LocationFinder } from "@/components/LocationFinder";
import { JsonLd } from "@/components/ui";
import { CONTENT_CHECKED_AT, locations } from "@/lib/content";
import { formatDateNL } from "@/lib/format";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Vestigingen — sushi bestellen bij jou in de buurt",
  description: `Alle ${locations.length} vestigingen van Hayai Sushi: ${locations.map((l) => l.name).join(", ")}. Bekijk adres, openingstijden en bestel sushi om te bezorgen of af te halen.`,
  alternates: { canonical: "/vestigingen" },
};

export default function LocationsPage() {
  return (
    <div className="container-x pb-24 pt-28 lg:pt-32">
      <p className="eyebrow text-knop">Vestigingen</p>
      <h1 className="mt-4 text-[clamp(3rem,8vw,6.5rem)]">Find your Hayai.</h1>
      <p className="mt-4 max-w-2xl text-lg text-grijs">
        {locations.length} vestigingen in Nederland. Kies bezorgen of afhalen, zoek je vestiging en bestel direct. Gegevens gecontroleerd op {formatDateNL(CONTENT_CHECKED_AT)}.
      </p>
      <div className="mt-10">
        <LocationFinder />
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Vestigingen Hayai Sushi",
          itemListElement: locations.map((l, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE.url}/vestigingen/${l.slug}`,
            name: `Hayai Sushi ${l.name}`,
          })),
        }}
      />
    </div>
  );
}
