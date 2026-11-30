import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { locations, menuProducts } from "@/lib/content";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hayai Sushi — sushi & poké bowls, delivery or pick-up",
  description: `Order sushi, poké bowls and sushi boxes from Hayai Sushi. Delivery or pick-up at ${locations.length} locations in the Netherlands.`,
  alternates: { canonical: "/en", languages: { "nl-NL": "/", en: "/en" } },
};

/**
 * English landing page (prototype scope). UI copy is translated; product names are kept as on the
 * official menu. Full EN versions of all pages are listed as a follow-up in docs/ITERATION-LOG.md.
 */
export default function EnglishHome() {
  return (
    <div lang="en">
      <section className="on-dark bg-nori pb-20 pt-28 text-white lg:pt-36">
        <div className="container-x">
          <p className="eyebrow text-rood">Sushi · Poké bowls · Boxes</p>
          <h1 className="mt-5 text-[clamp(3rem,9vw,7.5rem)]">Fresh sushi, <span className="text-rood">fast.</span></h1>
          <p className="mt-6 max-w-xl text-lg text-white/80">
            Hayai means “fast” in Japanese. Order sushi, poké bowls and sushi boxes for delivery or pick-up from {locations.length} Hayai Sushi locations in the Netherlands.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/vestigingen" className="btn btn-primary"><MapPin size={18} aria-hidden /> Find your location</Link>
            <Link href="/menu" className="btn btn-ghost-light">View the menu ({menuProducts.length} items)</Link>
          </div>
        </div>
      </section>
      <section className="container-x grid gap-10 py-20 md:grid-cols-3">
        {[
          ["1. Choose", "Browse the full menu — no need to pick a location first. Prices may differ per location."],
          ["2. Pick a location", "Delivery or pick-up. Opening hours and contact details are on each location page."],
          ["3. Order", "Checkout and payment happen in Hayai Sushi’s official ordering environment."],
        ].map(([t, d]) => (
          <div key={t}><h2 className="text-3xl">{t}</h2><p className="mt-3 text-grijs">{d}</p></div>
        ))}
      </section>
      <section className="container-x pb-24">
        <p className="rounded-[12px] bg-white p-6 text-sm">
          Allergen information is listed per dish (in Dutch) based on hayaisushi.nl. Cross-contamination is not specified at the source — if you have a severe allergy, please contact your location before ordering.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn btn-dark" href={SITE.appStore} target="_blank" rel="noopener noreferrer" data-event="app_download_click">App Store</a>
          <a className="btn btn-dark" href={SITE.playStore} target="_blank" rel="noopener noreferrer" data-event="app_download_click">Google Play</a>
          <Link href="/" hrefLang="nl" className="btn btn-ghost">Nederlands <ArrowRight size={16} aria-hidden /></Link>
        </div>
      </section>
    </div>
  );
}
