import type { Metadata } from "next";
import Link from "next/link";
import { PromotionBlock } from "@/components/PromotionBlock";
import { CONTENT_CHECKED_AT, getProduct, locations } from "@/lib/content";
import { dealSummary } from "@/lib/deals";
import { formatDateNL, formatPrice } from "@/lib/format";
import { CAMPAIGN_BOXES } from "@/lib/promotions";

export const metadata: Metadata = {
  title: "Acties & sushi deals",
  description: "Actuele sushi deals van Hayai Sushi, met de originele actievoorwaarden: gratis rolls en boxacties per vestiging.",
  alternates: { canonical: "/acties" },
};

export default function DealsPage() {
  const deals = dealSummary();
  return (
    <div className="container-x pb-24 pt-28 lg:pt-32">
      <p className="eyebrow text-knop">Acties</p>
      <h1 className="mt-4 text-[clamp(3rem,8vw,6.5rem)]">Sushi deals.</h1>
      <p className="mt-4 max-w-2xl text-lg text-grijs">
        Alleen acties die op hayaisushi.nl staan, met de originele voorwaarden. Geen nep-afteltimers, geen verzonnen kortingen. Gecontroleerd op {formatDateNL(CONTENT_CHECKED_AT)}.
      </p>

      <div className="mt-12"><PromotionBlock /></div>

      <section aria-labelledby="box-deals" className="mt-20">
        <h2 id="box-deals" className="text-[clamp(2rem,4vw,3rem)]">Boxacties per vestiging</h2>
        <p className="mt-2 max-w-2xl text-grijs">Zoals vermeld in het blok ‘Acties’ op de menukaart. De vergelijkingsprijs (“ipv”) is de tekst van Hayai Sushi zelf.</p>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <thead className="border-b-2 border-nori text-sm">
              <tr>
                <th scope="col" className="py-3 pr-4">Actie</th>
                <th scope="col" className="py-3 pr-4">Volgens de menukaart</th>
                <th scope="col" className="py-3 pr-4">Menuprijs</th>
                <th scope="col" className="py-3">Vestigingen</th>
              </tr>
            </thead>
            <tbody>
              {deals.map((d) => {
                const p = d.productId ? getProduct(d.productId) : null;
                const missing = locations.filter((l) => !d.locations.includes(l.slug));
                return (
                  <tr key={d.title + d.text} className="border-b border-nori/10 align-top">
                    <th scope="row" className="py-4 pr-4 font-extrabold">{p ? <Link className="link-underline" href={`/menu/${p.id}`}>{d.title}</Link> : d.title}</th>
                    <td className="py-4 pr-4">{d.text}</td>
                    <td className="py-4 pr-4 font-semibold tabular-nums">{p ? (p.priceMin === p.priceMax ? formatPrice(p.priceMin) : `vanaf ${formatPrice(p.priceMin)}`) : "—"}</td>
                    <td className="py-4 text-sm">
                      {d.locations.length} van {locations.length}
                      {missing.length > 0 && missing.length < 6 && <span className="block text-grijs">niet bij: {missing.map((m) => m.name).join(", ")}</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="campaigns" className="mt-20">
        <h2 id="campaigns" className="text-[clamp(2rem,4vw,3rem)]">Uitgelichte boxen</h2>
        <p className="mt-2 text-grijs">Uit de homepage-campagne van hayaisushi.nl.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {CAMPAIGN_BOXES.map((b) => {
            const p = getProduct(b.productId);
            return (
              <article key={b.id} className="rounded-[12px] bg-white p-6">
                <p className="eyebrow text-knop">{b.tagline}</p>
                <h3 className="mt-2 text-3xl">{b.title}</h3>
                <p className="mt-3 text-grijs">In de box: {b.contents.join(", ")}.</p>
                {p && <Link href={`/menu/${p.id}`} className="btn btn-dark btn-sm mt-5">{p.name} · {formatPrice(p.priceMin)}</Link>}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
