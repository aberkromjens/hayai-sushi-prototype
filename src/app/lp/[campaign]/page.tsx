import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { QuickOrder } from "@/components/QuickOrder";
import { PromotionBlock } from "@/components/PromotionBlock";
import { getProduct, locations, type Product } from "@/lib/content";
import { formatPrice } from "@/lib/format";
import { CAMPAIGNS } from "@/lib/campaigns";

export const dynamicParams = false;
export function generateStaticParams() {
  return CAMPAIGNS.map((c) => ({ campaign: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ campaign: string }> }): Promise<Metadata> {
  const { campaign } = await params;
  const c = CAMPAIGNS.find((x) => x.slug === campaign);
  if (!c) return {};
  // SEA-landingspagina's horen niet in de organische index (dubbele content met menu/vestigingen).
  return { title: c.title, description: c.description, robots: { index: false, follow: true }, alternates: { canonical: `/lp/${c.slug}` } };
}

export default async function CampaignPage({ params }: { params: Promise<{ campaign: string }> }) {
  const { campaign } = await params;
  const c = CAMPAIGNS.find((x) => x.slug === campaign);
  if (!c) notFound();
  const items = c.productIds.map(getProduct).filter(Boolean) as Product[];
  const lead = items[0];

  return (
    <div>
      {/* Boven de vouw: belofte, één zin, aanbod met prijs, één CTA */}
      <section className="on-dark bg-nori pb-14 pt-24 text-white sm:pt-28">
        <div className="container-x grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h1 className="text-[clamp(2.6rem,7vw,5.5rem)]">{c.headline}</h1>
            <p className="mt-4 max-w-xl text-lg text-white/80">{c.oneLiner}</p>
            {lead && (
              <p className="mt-4 text-lg font-extrabold">
                {lead.name}{lead.pieces ? ` · ${lead.pieces} stuks` : ""} · {lead.priceMin === lead.priceMax ? formatPrice(lead.priceMin) : `vanaf ${formatPrice(lead.priceMin)}`}
              </p>
            )}
            <div className="mt-6"><QuickOrder source={`lp_${c.slug}`} mode={c.mode} dark /></div>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm text-white/70">
              <li className="flex items-center gap-1.5"><Check size={16} aria-hidden /> {locations.length} vestigingen</li>
              <li className="flex items-center gap-1.5"><Check size={16} aria-hidden /> Bezorgen of afhalen</li>
              <li className="flex items-center gap-1.5"><Check size={16} aria-hidden /> Allergenen per gerecht</li>
            </ul>
          </div>
          {lead?.imageSmall && (
            <div className="relative hidden aspect-[3/2] overflow-hidden rounded-[12px] lg:block">
              <Image src={lead.image ?? lead.imageSmall} alt={`${lead.name} — productfoto Hayai Sushi`} fill priority sizes="40vw" className="object-cover" />
            </div>
          )}
        </div>
      </section>

      {c.showPromotion && (
        <section className="container-x py-12"><PromotionBlock /></section>
      )}

      <section className="container-x py-14" aria-labelledby="offer-title">
        <h2 id="offer-title" className="text-3xl">{c.offerLabel}</h2>
        <ul className="mt-6 grid gap-6 min-[460px]:grid-cols-2 lg:grid-cols-4">
          {items.map((p) => (
            <li key={p.id}>
              <Link href={`/menu/${p.id}`} className="group block">
                <div className="relative aspect-[3/2] overflow-hidden rounded-[12px] bg-nori">
                  {p.imageSmall && <Image src={p.imageSmall} alt={`${p.name} — productfoto`} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" loading="lazy" />}
                </div>
                <p className="mt-3 font-extrabold group-hover:underline">{p.name}</p>
              </Link>
              <p className="text-sm text-grijs">{[p.pieces ? `${p.pieces} stuks` : null, p.priceMin === p.priceMax ? formatPrice(p.priceMin) : `vanaf ${formatPrice(p.priceMin)}`].filter(Boolean).join(" · ")}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-grijs">Prijzen volgens de menukaart op hayaisushi.nl; kunnen per vestiging verschillen.</p>
        <Link href="/menu" className="btn btn-ghost mt-6">Bekijk het hele menu</Link>
      </section>
    </div>
  );
}
