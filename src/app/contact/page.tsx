import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/InfoPage";
import { JsonLd } from "@/components/ui";
import { FAQ } from "@/lib/faq";
import { locations } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact & veelgestelde vragen",
  description: "Contactgegevens van alle Hayai Sushi-vestigingen en antwoorden op veelgestelde vragen over bestellen, bezorgen, allergenen en acties.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <InfoPage
      eyebrow="Contact"
      title="Vragen? Bel je vestiging."
      intro={<p>Elke vestiging heeft een eigen telefoonnummer en e-mailadres. Een centraal klantenservicenummer staat niet op hayaisushi.nl.</p>}
      source={{ href: "https://www.hayaisushi.nl/contact", label: "hayaisushi.nl/contact", checkedAt: "30 november 2026" }}
    >
      <h2 id="faq">Veelgestelde vragen</h2>
      <div className="not-prose mt-6 max-w-3xl divide-y divide-nori/10 border-y border-nori/10">
        {FAQ.map((f) => (
          <details key={f.q} className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-extrabold">
              {f.q}
              <span className="text-2xl transition-transform group-open:rotate-45" aria-hidden>+</span>
            </summary>
            <p className="mt-3 text-grijs">{f.a}</p>
          </details>
        ))}
      </div>

      <h2>Alle vestigingen</h2>
      <div className="not-prose mt-6 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b-2 border-nori">
            <tr><th scope="col" className="py-3 pr-4">Vestiging</th><th scope="col" className="py-3 pr-4">Adres</th><th scope="col" className="py-3 pr-4">Telefoon</th><th scope="col" className="py-3">E-mail</th></tr>
          </thead>
          <tbody>
            {locations.map((l) => (
              <tr key={l.slug} className="border-b border-nori/10">
                <th scope="row" className="py-3 pr-4 font-extrabold"><Link className="link-underline" href={`/vestigingen/${l.slug}`}>{l.name}</Link></th>
                <td className="py-3 pr-4">{l.street}, {l.postalCode} {l.city}</td>
                <td className="py-3 pr-4">{l.phone ? <a className="underline underline-offset-4" href={`tel:${l.phone.replace(/[^\d+]/g, "")}`}>{l.phone}</a> : <span className="text-grijs">niet vermeld</span>}</td>
                <td className="py-3"><a className="underline underline-offset-4" href={`mailto:${l.email}`}>{l.email}</a></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Overig</h2>
      <ul>
        <li>Franchise: <a href="mailto:info@hayaisushi.nl">info@hayaisushi.nl</a></li>
        <li>Vacatures: <a href="mailto:jobs@hayaisushi.nl">jobs@hayaisushi.nl</a></li>
      </ul>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </InfoPage>
  );
}
