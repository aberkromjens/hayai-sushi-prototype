import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { OpenBadge } from "@/components/OpenBadge";
import { SetLocationButton } from "@/components/SetLocationButton";
import { JsonLd } from "@/components/ui";
import { CONTENT_CHECKED_AT, categories, categorySlug, getLocation, locations, menuProducts, primaryCategory } from "@/lib/content";
import { getLocationDeals } from "@/lib/deals";
import { formatDateNL, formatPrice } from "@/lib/format";
import { DAYS, DAY_LABEL, toSchemaHours } from "@/lib/hours";
import { SITE } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const l = getLocation((await params).slug);
  if (!l) return {};
  return {
    title: `Sushi bestellen ${l.name} — bezorgen of afhalen`,
    description: `Hayai Sushi ${l.name}, ${l.street} ${l.city}. Sushi, poké bowls en sushiboxen laten bezorgen of afhalen. Bekijk openingstijden, menu en prijzen van deze vestiging.`,
    alternates: { canonical: `/vestigingen/${l.slug}` },
  };
}

export default async function LocationPage({ params }: { params: Promise<{ slug: string }> }) {
  const l = getLocation((await params).slug);
  if (!l) notFound();
  const deals = getLocationDeals(l.slug);
  const localMenu = categories
    .filter((c) => !["Extra's", "Drankjes", "Ben & Jerry's 100ml", "Ben & Jerry's 465ml"].includes(c))
    .map((c) => ({ c, items: menuProducts.filter((p) => primaryCategory(p) === c && p.availableAt.includes(l.slug)) }))
    .filter((g) => g.items.length);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Hayai Sushi ${l.street} ${l.postalCode} ${l.city}`)}`;

  return (
    <div className="pb-24">
      <section className="on-dark bg-nori pb-16 pt-28 text-white lg:pt-36">
        <div className="container-x">
          <nav aria-label="Kruimelpad" className="text-sm text-white/60">
            <Link href="/vestigingen" className="hover:text-white">Vestigingen</Link> / <span aria-current="page">{l.name}</span>
          </nav>
          <h1 className="mt-6 text-[clamp(2.8rem,8vw,6.5rem)]">
            Sushi bestellen in <span className="text-rood">{l.name}.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/80">
            Hayai Sushi {l.name} bezorgt sushi, poké bowls en sushiboxen, of je haalt je bestelling zelf af aan de {l.street}.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={l.orderUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary" data-event="click_order">
              Bestel bij Hayai {l.name} <ArrowUpRight size={18} aria-hidden />
              <span className="sr-only">(officiële bestelomgeving, nieuw tabblad)</span>
            </a>
            <SetLocationButton slug={l.slug} name={l.name} />
          </div>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-1">
            <OpenBadge hours={l.hours.delivery} label="Bezorgen" />
            <OpenBadge hours={l.hours.takeaway} label="Afhalen" />
          </div>
        </div>
      </section>

      <div className="container-x mt-16 grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <aside className="space-y-10">
          <section aria-labelledby="contact-title">
            <h2 id="contact-title" className="text-2xl">Adres &amp; contact</h2>
            <ul className="mt-4 space-y-3">
              <li className="flex gap-3"><MapPin className="mt-1 shrink-0 text-knop" size={18} aria-hidden /><span>{l.street}<br />{l.postalCode} {l.city}<br /><a className="text-sm font-semibold underline underline-offset-4" href={mapsUrl} target="_blank" rel="noopener noreferrer">Route in Google Maps</a></span></li>
              {l.phone ? (
                <li className="flex gap-3"><Phone className="mt-1 shrink-0 text-knop" size={18} aria-hidden /><a className="font-semibold underline underline-offset-4" href={`tel:${l.phone.replace(/[^\d+]/g, "")}`}>{l.phone}</a></li>
              ) : (
                <li className="flex gap-3 text-sm text-grijs"><Phone className="mt-0.5 shrink-0" size={18} aria-hidden />Telefoonnummer niet vermeld op hayaisushi.nl</li>
              )}
              <li className="flex gap-3"><Mail className="mt-1 shrink-0 text-knop" size={18} aria-hidden /><a className="font-semibold underline underline-offset-4" href={`mailto:${l.email}`}>{l.email}</a></li>
            </ul>
            <p className="mt-3 text-xs text-grijs">KvK {l.kvk}</p>
          </section>

          <section aria-labelledby="hours-title">
            <h2 id="hours-title" className="text-2xl">Openingstijden</h2>
            <table className="mt-4 w-full text-left text-sm">
              <thead>
                <tr className="border-b border-nori/15 text-grijs">
                  <th scope="col" className="py-2 font-semibold">Dag</th>
                  <th scope="col" className="py-2 font-semibold">Bezorgen</th>
                  <th scope="col" className="py-2 font-semibold">Afhalen</th>
                </tr>
              </thead>
              <tbody>
                {DAYS.map((d) => (
                  <tr key={d} className="border-b border-nori/10">
                    <th scope="row" className="py-2 font-semibold">{DAY_LABEL[d]}</th>
                    <td className="py-2">{l.hours.delivery?.[d] ?? "—"}</td>
                    <td className="py-2">{l.hours.takeaway?.[d] ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-xs text-grijs">Bron: {l.source.url}, gecontroleerd op {formatDateNL(l.source.checkedAt)}. Afwijkende tijden op feestdagen zijn niet vermeld.</p>
          </section>

          <section aria-labelledby="info-title" className="rounded-[12px] bg-white p-6">
            <h2 id="info-title" className="text-xl">Bezorggebied &amp; bezorgkosten</h2>
            <p className="mt-2 text-sm text-grijs">
              Het bezorggebied, de minimale bestelwaarde en eventuele bezorgkosten worden per adres berekend in de officiële bestelomgeving. Die gegevens staan niet publiek op de site, dus we tonen ze hier niet.
            </p>
          </section>

          {deals.length > 0 && (
            <section aria-labelledby="deals-title">
              <h2 id="deals-title" className="text-2xl">Acties bij {l.name}</h2>
              <ul className="mt-4 divide-y divide-nori/10 border-y border-nori/10">
                {deals.map((d) => (
                  <li key={d.title + d.text} className="py-3">
                    <p className="font-extrabold">{d.productId ? <Link className="link-underline" href={`/menu/${d.productId}`}>{d.title}</Link> : d.title}</p>
                    <p className="text-sm text-grijs">{d.text}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-grijs">Zoals vermeld op de menukaart van deze vestiging op {formatDateNL(CONTENT_CHECKED_AT)}.</p>
            </section>
          )}
        </aside>

        <section aria-labelledby="local-menu">
          <h2 id="local-menu" className="text-[clamp(2rem,4vw,3rem)]">Menu Hayai {l.name}</h2>
          <p className="mt-2 text-sm text-grijs">Prijzen van deze vestiging. Bekijk een gerecht voor ingrediënten en allergenen.</p>
          <div className="mt-6 space-y-10">
            {localMenu.map((g) => (
              <div key={g.c}>
                <h3 className="text-xl font-black">
                  <Link href={`/menu?categorie=${categorySlug(g.c)}`} className="link-underline">{g.c}</Link>
                </h3>
                <ul className="mt-3 divide-y divide-nori/10 border-y border-nori/10">
                  {g.items.map((p) => (
                    <li key={p.id} className="flex items-baseline justify-between gap-4 py-2.5">
                      <Link href={`/menu/${p.id}`} className="link-underline font-semibold">{p.name}{p.pieces ? <span className="ml-2 text-sm font-normal text-grijs">{p.pieces} st.</span> : null}</Link>
                      <span className="shrink-0 font-extrabold tabular-nums">{formatPrice(p.priceByLocation[l.slug])}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>

      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Restaurant",
            "@id": `${SITE.url}/vestigingen/${l.slug}#restaurant`,
            name: `Hayai Sushi ${l.name}`,
            servesCuisine: ["Sushi", "Poké bowls"],
            url: `${SITE.url}/vestigingen/${l.slug}`,
            telephone: l.phone || undefined,
            email: l.email,
            address: { "@type": "PostalAddress", streetAddress: l.street, postalCode: l.postalCode, addressLocality: l.city, addressCountry: "NL" },
            geo: { "@type": "GeoCoordinates", latitude: l.lat, longitude: l.lng },
            openingHoursSpecification: toSchemaHours(l.hours.takeaway ?? l.hours.delivery),
            hasMenu: `${SITE.url}/menu`,
            acceptsReservations: false,
            parentOrganization: { "@type": "Organization", name: "Hayai Sushi", url: SITE.officialUrl },
            potentialAction: { "@type": "OrderAction", target: l.orderUrl, deliveryMethod: ["http://purl.org/goodrelations/v1#DeliveryModeOwnFleet", "http://purl.org/goodrelations/v1#DeliveryModePickUp"] },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
              { "@type": "ListItem", position: 2, name: "Vestigingen", item: `${SITE.url}/vestigingen` },
              { "@type": "ListItem", position: 3, name: l.name, item: `${SITE.url}/vestigingen/${l.slug}` },
            ],
          },
        ]}
      />
    </div>
  );
}
