import Link from "next/link";
import { Logo } from "./Logo";
import { locations, CONTENT_CHECKED_AT } from "@/lib/content";
import { SITE, PROTOTYPE_NOTICE } from "@/lib/site";
import { formatDateNL } from "@/lib/format";

export function Footer() {
  return (
    <footer className="on-dark bg-nori text-white">
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1.1fr_2fr] lg:py-20">
        <div>
          <div className="w-[140px]"><Logo variant="dark" /></div>
          <p className="mt-6 max-w-sm text-white/75">
            Sushi, poké bowls en meer — bezorgen of afhalen bij {locations.length} vestigingen in Nederland.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="btn btn-ghost-light btn-sm" href={SITE.appStore} rel="noopener noreferrer" target="_blank">App Store</a>
            <a className="btn btn-ghost-light btn-sm" href={SITE.playStore} rel="noopener noreferrer" target="_blank">Google Play</a>
          </div>
          <ul className="mt-6 flex gap-5 text-sm font-semibold text-white/80">
            <li><a className="link-underline" href={SITE.instagram} rel="noopener noreferrer" target="_blank">Instagram</a></li>
            <li><a className="link-underline" href={SITE.facebook} rel="noopener noreferrer" target="_blank">Facebook</a></li>
          </ul>
        </div>

        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <h2 className="eyebrow text-white/60">Bestellen</h2>
            <ul className="mt-4 space-y-2 font-semibold">
              <li><Link className="link-underline" href="/menu">Menu</Link></li>
              <li><Link className="link-underline" href="/acties">Acties</Link></li>
              <li><Link className="link-underline" href="/vestigingen">Alle vestigingen</Link></li>
              <li><Link className="link-underline" href="/catering">Catering</Link></li>
              <li><Link className="link-underline" href="/allergenen">Allergenen</Link></li>
              <li><a className="link-underline" href={SITE.official.account} rel="noopener noreferrer" target="_blank">Account (officiële site)</a></li>
            </ul>
          </div>
          <div>
            <h2 className="eyebrow text-white/60">Hayai</h2>
            <ul className="mt-4 space-y-2 font-semibold">
              <li><Link className="link-underline" href="/over-hayai">Over Hayai Sushi</Link></li>
              <li><Link className="link-underline" href="/werken-bij">Werken bij Hayai</Link></li>
              <li><Link className="link-underline" href="/franchise">Franchise</Link></li>
              <li><Link className="link-underline" href="/contact">Contact &amp; FAQ</Link></li>
            </ul>
            <h2 className="eyebrow mt-8 text-white/60">Juridisch</h2>
            <ul className="mt-4 space-y-2 text-sm font-semibold">
              <li><Link className="link-underline" href="/voorwaarden">Algemene voorwaarden</Link></li>
              <li><Link className="link-underline" href="/privacy">Privacyverklaring</Link></li>
              <li><Link className="link-underline" href="/cookies">Cookies</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="eyebrow text-white/60">Sushi bestellen in</h2>
            <ul className="mt-4 columns-2 gap-4 space-y-1.5 text-sm text-white/80 sm:columns-1 lg:columns-2">
              {locations.map((l) => (
                <li key={l.slug} className="break-inside-avoid">
                  <Link className="link-underline" href={`/vestigingen/${l.slug}`}>{l.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-white/60 sm:flex-row sm:justify-between">
          <p>{PROTOTYPE_NOTICE}</p>
          <p>Menu- en vestigingsdata gecontroleerd op {formatDateNL(CONTENT_CHECKED_AT)} · bron: hayaisushi.nl</p>
        </div>
      </div>
    </footer>
  );
}
