import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/InfoPage";
import { ALLERGEN_LABELS, CONTENT_CHECKED_AT, categories, menuProducts, primaryCategory } from "@/lib/content";
import { formatDateNL } from "@/lib/format";

export const metadata: Metadata = {
  title: "Allergenen",
  description: "Allergenenoverzicht van alle gerechten van Hayai Sushi, zoals vermeld op hayaisushi.nl.",
  alternates: { canonical: "/allergenen" },
};

export default function AllergensPage() {
  const cols = Object.keys(ALLERGEN_LABELS).filter((a) => menuProducts.some((p) => p.allergens.includes(a)));
  return (
    <InfoPage
      eyebrow="Allergenen"
      title="Allergenen per gerecht."
      intro={
        <p>
          Overgenomen van de menukaarten op hayaisushi.nl ({formatDateNL(CONTENT_CHECKED_AT)}). Kruisbesmetting wordt op de bron niet vermeld. Heb je een (ernstige) allergie? Neem vóór het bestellen contact op met{" "}
          <Link className="underline" href="/contact">je vestiging</Link>. Filteren kan ook in het <Link className="underline" href="/menu">menu</Link>.
        </p>
      }
      source={{ href: "https://www.hayaisushi.nl/allergenen", label: "hayaisushi.nl/allergenen en menukaarten per vestiging", checkedAt: formatDateNL(CONTENT_CHECKED_AT) }}
    >
      <div className="not-prose space-y-12">
        {categories.map((c) => {
          const items = menuProducts.filter((p) => primaryCategory(p) === c);
          return (
            <section key={c} aria-labelledby={`al-${c}`}>
              <h2 id={`al-${c}`} className="text-2xl">{c}</h2>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full min-w-[760px] text-left text-sm">
                  <caption className="sr-only">Allergenen in {c}. ● = bevat dit allergeen.</caption>
                  <thead>
                    <tr className="border-b-2 border-nori">
                      <th scope="col" className="py-2 pr-3">Gerecht</th>
                      {cols.map((a) => <th key={a} scope="col" className="px-1 py-2 text-center text-xs font-extrabold">{ALLERGEN_LABELS[a]}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((p) => (
                      <tr key={p.id} className="border-b border-nori/10">
                        <th scope="row" className="py-2 pr-3 font-semibold"><Link className="link-underline" href={`/menu/${p.id}`}>{p.name}</Link></th>
                        {p.allergenStatus === "unknown" ? (
                          <td colSpan={cols.length} className="py-2 text-center text-xs font-semibold text-grijs">Niet vermeld op de bron — vraag na bij de vestiging</td>
                        ) : (
                          cols.map((a) => (
                            <td key={a} className="px-1 py-2 text-center">
                              {p.allergens.includes(a) ? <span aria-label={`bevat ${ALLERGEN_LABELS[a]}`} className="font-black text-knop">●</span> : <span className="sr-only">niet vermeld</span>}
                            </td>
                          ))
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          );
        })}
      </div>
    </InfoPage>
  );
}
