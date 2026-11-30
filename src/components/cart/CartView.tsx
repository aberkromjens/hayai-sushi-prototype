"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AlertTriangle, ArrowUpRight, ClipboardCopy, Minus, Plus, Trash2 } from "lucide-react";
import { useCart, type OrderMode } from "./CartProvider";
import { getLocation, getProduct, locations, priceAt, wasteOptions } from "@/lib/content";
import { formatPrice } from "@/lib/format";
import { PROMOTIONS, freeRollsFor, isPromotionActive, type Promotion } from "@/lib/promotions";
import { track } from "@/lib/analytics";

export function CartView() {
  const cart = useCart();
  const [promo, setPromo] = useState<Promotion | null>(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => setPromo(PROMOTIONS.find((p) => isPromotionActive(p)) ?? null), []);

  if (!cart.hydrated) return <p className="text-grijs">Winkelmand laden…</p>;

  const loc = cart.location ? getLocation(cart.location) : null;
  const lines = cart.lines.map((l) => ({ ...l, product: getProduct(l.id)! })).filter((l) => l.product);
  const unavailable = loc ? lines.filter((l) => !l.product.availableAt.includes(loc.slug)) : [];
  const free = promo && cart.subtotal != null ? freeRollsFor(cart.subtotal, promo) : 0;

  if (!lines.length)
    return (
      <div className="rounded-[12px] bg-white p-10 text-center">
        <p className="text-2xl font-black">Je winkelmand is nog leeg.</p>
        <p className="mt-2 text-grijs">Kies je favorieten in het menu.</p>
        <Link href="/menu" className="btn btn-primary mt-6">Bekijk het menu</Link>
      </div>
    );

  const listText = () =>
    lines.map((l) => `${l.qty}× ${l.product.name}`).join("\n") + (cart.wasteOptions.length ? `\n\n${cart.wasteOptions.map((w) => getProduct(w)?.name).join("\n")}` : "");

  return (
    <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
      <section aria-labelledby="lines-title">
        <h2 id="lines-title" className="sr-only">Gerechten in je winkelmand</h2>
        <ul className="divide-y divide-nori/10 border-y border-nori/10">
          {lines.map(({ id, qty, product: p }) => {
            const price = priceAt(p, cart.location);
            const na = loc && !p.availableAt.includes(loc.slug);
            return (
              <li key={id} className="grid grid-cols-[72px_1fr] gap-4 py-5 sm:grid-cols-[96px_1fr_auto] sm:items-center">
                <div className="relative aspect-square overflow-hidden rounded-[10px] bg-nori">
                  {p.imageSmall && <Image src={p.imageSmall} alt="" fill sizes="96px" className="object-cover" />}
                </div>
                <div>
                  <Link href={`/menu/${p.id}`} className="text-lg font-extrabold link-underline">{p.name}</Link>
                  <p className="text-sm text-grijs">
                    {na ? <span className="font-semibold text-knop">Niet op de menukaart van {loc!.name}</span> : cart.location ? `${formatPrice(price)} per stuk` : p.priceMin === p.priceMax ? `${formatPrice(p.priceMin)} per stuk` : `vanaf ${formatPrice(p.priceMin)} per stuk`}
                  </p>
                </div>
                <div className="col-start-2 flex items-center gap-3 sm:col-start-3">
                  <div className="inline-flex items-center rounded-full border border-lijn bg-white">
                    <button type="button" className="flex h-11 w-11 items-center justify-center" onClick={() => cart.setQty(id, qty - 1)} aria-label={`Eén ${p.name} minder`}><Minus size={16} aria-hidden /></button>
                    <span className="w-7 text-center font-extrabold tabular-nums" aria-live="polite" aria-label={`Aantal ${p.name}: ${qty}`}>{qty}</span>
                    <button type="button" className="flex h-11 w-11 items-center justify-center" onClick={() => cart.setQty(id, qty + 1)} aria-label={`Eén ${p.name} meer`}><Plus size={16} aria-hidden /></button>
                  </div>
                  <span className="w-20 text-right font-extrabold tabular-nums">{cart.location && price != null ? formatPrice(price * qty) : ""}</span>
                  <button type="button" className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-white" onClick={() => cart.remove(id)} aria-label={`${p.name} verwijderen`}><Trash2 size={18} aria-hidden /></button>
                </div>
              </li>
            );
          })}
        </ul>

        <fieldset className="mt-8">
          <legend className="text-lg font-black">Samen tegen verspilling</legend>
          <p className="mt-1 text-sm text-grijs">Dezelfde opties als op hayaisushi.nl. Vink ze daar ook aan bij het afrekenen.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {wasteOptions.map((w) => (
              <button key={w.id} type="button" className="chip" aria-pressed={cart.wasteOptions.includes(w.id)} onClick={() => cart.toggleWaste(w.id)}>
                {w.name}
              </button>
            ))}
          </div>
        </fieldset>
      </section>

      <aside aria-labelledby="summary-title" className="h-fit rounded-[12px] bg-white p-6 lg:sticky lg:top-24">
        <h2 id="summary-title" className="text-2xl">Overzicht</h2>

        <div role="radiogroup" aria-label="Bestelwijze" className="mt-5 grid grid-cols-2 rounded-full bg-rijst p-1">
          {(["bezorgen", "afhalen"] as OrderMode[]).map((m) => (
            <button key={m} role="radio" aria-checked={cart.mode === m} onClick={() => cart.setMode(m)} className={`min-h-11 rounded-full text-sm font-extrabold capitalize ${cart.mode === m ? "bg-nori text-white" : ""}`}>
              {m}
            </button>
          ))}
        </div>

        <label className="mt-4 block">
          <span className="text-sm font-semibold">Vestiging</span>
          <select className="field mt-1" value={cart.location ?? ""} onChange={(e) => cart.setLocation(e.target.value || null)}>
            <option value="">Kies je vestiging…</option>
            {locations.map((l) => <option key={l.slug} value={l.slug}>Hayai {l.name}</option>)}
          </select>
        </label>

        {unavailable.length > 0 && (
          <p className="mt-3 flex gap-2 rounded-[12px] bg-rijst p-3 text-sm">
            <AlertTriangle size={18} className="shrink-0 text-knop" aria-hidden />
            {unavailable.map((u) => u.product.name).join(", ")} {unavailable.length === 1 ? "staat" : "staan"} niet op de menukaart van {loc!.name}.
          </p>
        )}

        <dl className="mt-6 space-y-2 border-t border-nori/10 pt-4">
          <div className="flex justify-between"><dt>Subtotaal</dt><dd className="font-extrabold tabular-nums">{cart.subtotal != null ? formatPrice(cart.subtotal) : "Kies een vestiging"}</dd></div>
          <div className="flex justify-between text-sm text-grijs"><dt>{cart.mode === "bezorgen" ? "Bezorgkosten & minimum" : "Afhalen"}</dt><dd>{cart.mode === "bezorgen" ? "berekend bij bestellen" : "—"}</dd></div>
        </dl>

        {promo && cart.subtotal != null && (
          <div className="mt-4 rounded-[12px] bg-rijst p-4 text-sm">
            <p className="font-extrabold">{promo.title} (t/m {promo.validUntil.split("-").reverse().join("-")})</p>
            <p className="mt-1">
              {free > 0
                ? `Met dit subtotaal kom je in aanmerking voor ${free} gratis ${free === 1 ? "roll" : "rolls"} — je kiest ${free === 1 ? "hem" : "ze"} bij het afrekenen op ${promo.onlyVia}.`
                : `Nog ${formatPrice(promo.tiers![0].spend - cart.subtotal)} tot je eerste gratis roll.`}
            </p>
            <a href={promo.source} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block font-semibold underline">Voorwaarden</a>
          </div>
        )}

        <p className="mt-6 rounded-[12px] border-2 border-nori p-4 text-sm">
          <strong>Prototype:</strong> hier wordt niets besteld of betaald. Je winkelmand gaat niet automatisch mee; je kiest je gerechten in de officiële bestelomgeving van Hayai Sushi.
        </p>

        {loc ? (
          <a
            href={loc.orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mt-4 w-full"
            onClick={() => {
              track("begin_checkout", { location: loc.slug, mode: cart.mode, value: cart.subtotal, items: cart.count });
              track("click_order", { location: loc.slug, mode: cart.mode, source: "cart" });
            }}
          >
            Verder bij Hayai {loc.name} <ArrowUpRight size={18} aria-hidden />
            <span className="sr-only">(officiële bestelomgeving, nieuw tabblad)</span>
          </a>
        ) : (
          <button type="button" disabled className="btn mt-4 w-full cursor-not-allowed bg-lijn text-grijs">Kies eerst een vestiging</button>
        )}
        <button
          type="button"
          className="btn btn-ghost mt-3 w-full"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(listText());
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            } catch {}
          }}
        >
          <ClipboardCopy size={18} aria-hidden /> {copied ? "Lijstje gekopieerd" : "Kopieer mijn lijstje"}
        </button>
      </aside>
    </div>
  );
}
