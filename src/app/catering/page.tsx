import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "Sushi catering",
  description: "Sushi catering van Hayai Sushi voor feesten, partijen en evenementen. 365 dagen per jaar, op locatie vanaf €150.",
  alternates: { canonical: "/catering" },
};

export default function CateringPage() {
  return (
    <InfoPage
      eyebrow="Catering"
      title="Jouw feestje is compleet."
      intro={<p>Sushi catering voor alle feesten, partijen en evenementen — van babyshower en verjaardag tot bedrijfsfeest.</p>}
      source={{ href: "https://www.hayaisushi.nl/catering", label: "hayaisushi.nl/catering", checkedAt: "30 november 2026" }}
    >
      <dl className="not-prose grid gap-px overflow-hidden rounded-[12px] bg-nori/10 sm:grid-cols-3">
        {[["365", "dagen per jaar levering op locatie"], ["€150", "vanaf dit bedrag lever je op locatie"], ["3", "formaten partysushiboxen: groot, middel, klein"]].map(([n, l]) => (
          <div key={l} className="bg-rijst p-6"><dt className="text-5xl font-black">{n}</dt><dd className="mt-2 text-sm font-semibold text-grijs">{l}</dd></div>
        ))}
      </dl>
      <h2>Hoe werkt het?</h2>
      <p>Hayai levert dagverse sushi op locatie. Kies uit de grote, middelgrote of kleine partysushiboxen; alle sushiboxen vind je op de menukaart van elke vestiging.</p>
      <p><Link href="/menu?categorie=sushi-boxen">Bekijk de sushiboxen</Link> of <Link href="/contact">neem contact op met je vestiging</Link>.</p>
    </InfoPage>
  );
}
