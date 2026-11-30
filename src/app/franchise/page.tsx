import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "Franchise — start je eigen Hayai Sushi",
  description: "Start je eigen Hayai Sushi-vestiging. Franchise sinds 2018: in 8 stappen naar een eigen vestiging.",
  alternates: { canonical: "/franchise" },
};

const STEPS = ["Invullen franchiseformulier", "Kennismakingsgesprek", "Meedraaien in een winkel", "Marktonderzoek & ondernemingsplan", "Winkellocatie vastleggen", "Financieringsaanvraag (mogelijk)", "Training", "Verbouwing & opening"];
const FACTS: [string, string][] = [
  ["Startjaar franchise", "2018"],
  ["Type samenwerking", "Hard franchise"],
  ["Entreegeld, franchise fee, marketing fee", "In overleg"],
  ["Totale investering & eigen vermogen", "In overleg"],
  ["Minimum oppervlakte winkel", "80 m²"],
  ["Minimum aantal inwoners", "75.000"],
  ["Inkoop", "Verplichte inkoop bij logistiek partner"],
  ["Training", "Intensief trainingsprogramma van 2 maanden"],
];

export default function FranchisePage() {
  return (
    <InfoPage
      eyebrow="Franchise"
      title="Groei samen met Hayai."
      intro={<p>Hayai Sushi begon in 2016 met een eerste vestiging in Den Haag en werkt sinds 2018 met franchisenemers.</p>}
      source={{ href: "https://www.hayaisushi.nl/franchise", label: "hayaisushi.nl/franchise", checkedAt: "30 november 2026" }}
    >
      <h2>Wat Hayai als franchisegever biedt</h2>
      <p>Volgens Hayai: doeltreffende marketing, een geïntegreerd kassasysteem, website &amp; app, centrale inkoop &amp; logistiek, productontwikkeling en operationele coaching.</p>
      <h2>In 8 stappen je eigen vestiging</h2>
      <ol className="not-prose mt-6 grid gap-px overflow-hidden rounded-[12px] bg-nori/10 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <li key={s} className="bg-rijst p-5"><span className="text-3xl font-black text-knop">{i + 1}</span><p className="mt-2 font-semibold">{s}</p></li>
        ))}
      </ol>
      <h2>Facts</h2>
      <dl className="not-prose mt-4 max-w-2xl divide-y divide-nori/10 border-y border-nori/10">
        {FACTS.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-6 py-3"><dt className="font-semibold">{k}</dt><dd className="text-right">{v}</dd></div>
        ))}
      </dl>
      <h2>Interesse?</h2>
      <p>Stuur vrijblijvend een e-mail naar <a href="mailto:info@hayaisushi.nl">info@hayaisushi.nl</a>.</p>
    </InfoPage>
  );
}
