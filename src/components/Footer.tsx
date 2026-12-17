import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { BrushRing } from "./ui";
import { locations, CONTENT_CHECKED_AT } from "@/lib/content";
import { SITE, PROTOTYPE_NOTICE } from "@/lib/site";
import { formatDateNL } from "@/lib/format";

/** Footer V2 — onderdeel van de merkbeleving: gigantische naam, editorial kolommen, lijnen. */
export function Footer() {
  const col = "space-y-2 text-[0.95rem] font-semibold";
  return (
    <footer className="on-dark relative overflow-hidden bg-inkt text-white">
      <BrushRing aria-hidden className="pointer-events-none absolute -right-[12vw] top-[-10vw] w-[48vw] text-rood/25" strokeWidth={3} />
      <div className="relative px-5 pt-20 sm:px-8 md:px-[4vw] md:pt-28">
        <div className="grid gap-12 border-t border-white/15 pt-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="w-[120px]"><Logo variant="dark" /></div>
            <p className="mt-6 max-w-xs text-white/70">Sushi, poké bowls en meer — bezorgen of afhalen bij {locations.length} vestigingen in Nederland.</p>
            <Link href="/vestigingen" className="btn btn-primary mt-6">Bestel nu</Link>
          </div>
          <nav aria-label="Footer — bestellen" className="md:col-span-2">
            <h2 className="tech text-white/50">Bestellen</h2>
            <ul className={`mt-4 ${col}`}>
              <li><Link className="link-underline" href="/menu">Menu</Link></li>
              <li><Link className="link-underline" href="/acties">Acties</Link></li>
              <li><Link className="link-underline" href="/vestigingen">Vestigingen</Link></li>
              <li><Link className="link-underline" href="/catering">Catering</Link></li>
              <li><Link className="link-underline" href="/allergenen">Allergenen</Link></li>
              <li><a className="link-underline" href={SITE.official.account} rel="noopener noreferrer" target="_blank">Account</a></li>
            </ul>
          </nav>
          <nav aria-label="Footer — Hayai" className="md:col-span-2">
            <h2 className="tech text-white/50">Hayai</h2>
            <ul className={`mt-4 ${col}`}>
              <li><Link className="link-underline" href="/over-hayai">Over Hayai</Link></li>
              <li><Link className="link-underline" href="/werken-bij">Werken bij</Link></li>
              <li><Link className="link-underline" href="/franchise">Franchise</Link></li>
              <li><Link className="link-underline" href="/contact">Contact &amp; FAQ</Link></li>
              <li><Link className="link-underline" href="/en" hrefLang="en">English</Link></li>
            </ul>
            <h2 className="tech mt-8 text-white/50">Juridisch</h2>
            <ul className="mt-4 space-y-2 text-sm font-semibold">
              <li><Link className="link-underline" href="/voorwaarden">Voorwaarden</Link></li>
              <li><Link className="link-underline" href="/privacy">Privacy</Link></li>
              <li><Link className="link-underline" href="/cookies">Cookies</Link></li>
            </ul>
          </nav>
          <nav aria-label="Footer — sushi bestellen per stad" className="md:col-span-4">
            <h2 className="tech text-white/50">Sushi bestellen in</h2>
            <ul className="mt-4 columns-2 gap-6 text-sm text-white/75 sm:columns-3">
              {locations.map((l) => (
                <li key={l.slug} className="mb-1.5 break-inside-avoid"><Link className="link-underline" href={`/vestigingen/${l.slug}`}>{l.name}</Link></li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 py-6">
          <div className="flex flex-wrap gap-3">
            <a className="btn btn-ghost-light btn-sm" href={SITE.appStore} rel="noopener noreferrer" target="_blank" data-event="app_download_click">App Store <ArrowUpRight size={14} aria-hidden /></a>
            <a className="btn btn-ghost-light btn-sm" href={SITE.playStore} rel="noopener noreferrer" target="_blank" data-event="app_download_click">Google Play <ArrowUpRight size={14} aria-hidden /></a>
          </div>
          <ul className="tech flex gap-6 text-white/70">
            <li><a className="hover:text-white" href={SITE.instagram} rel="noopener noreferrer" target="_blank">Instagram</a></li>
            <li><a className="hover:text-white" href={SITE.facebook} rel="noopener noreferrer" target="_blank">Facebook</a></li>
          </ul>
        </div>
      </div>

      {/* gigantische naam als afsluiter (typografisch, het logo zelf blijft onaangetast) */}
      <p aria-hidden className="display-x select-none whitespace-nowrap px-[1vw] text-center text-[21.5vw] leading-[0.78] text-white">
        Hayai <span className="text-rood">Sushi</span>
      </p>

      <div className="relative border-t border-white/10 px-5 py-5 sm:px-8 md:px-[4vw]">
        <div className="tech flex flex-col gap-2 text-white/50 md:flex-row md:justify-between">
          <p>{PROTOTYPE_NOTICE}</p>
          <p>Data gecontroleerd {formatDateNL(CONTENT_CHECKED_AT)} · bron hayaisushi.nl</p>
        </div>
      </div>
    </footer>
  );
}
