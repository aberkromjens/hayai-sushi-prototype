"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Crosshair, Search } from "lucide-react";
import { locations, type Location } from "@/lib/content";
import { OpenBadge } from "./OpenBadge";
import { useCart, type OrderMode } from "./cart/CartProvider";
import { track } from "@/lib/analytics";

function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371, toRad = (x: number) => (x * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat), dLng = toRad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, "");

/**
 * Vestigingszoeker. Zoekt op plaats, vestiging, straat of postcode(deel) in de officiële
 * vestigingsgegevens. "Gebruik mijn locatie" sorteert op afstand; de locatie wordt niet opgeslagen
 * of verstuurd. Of een adres in het bezorggebied valt, bepaalt de officiële bestelomgeving.
 */
export function LocationFinder({ variant = "full" }: { variant?: "full" | "compact" }) {
  const { mode, setMode, setLocation, location: chosen } = useCart();
  const [q, setQ] = useState("");
  const [pos, setPos] = useState<{ lat: number; lng: number } | null>(null);
  const [geoMsg, setGeoMsg] = useState<string | null>(null);

  const pc4 = q.trim().match(/^(\d{4})/)?.[1];

  const results = useMemo(() => {
    const n = norm(q);
    let list: (Location & { km?: number })[];
    if (pc4) {
      // Indicatie: dichtstbijzijnde postcodenummers (PC4 is grofweg regionaal opgebouwd).
      list = [...locations]
        .sort((a, b) => Math.abs(+(a.postalCode ?? "0").slice(0, 4) - +pc4) - Math.abs(+(b.postalCode ?? "0").slice(0, 4) - +pc4))
        .slice(0, 5);
    } else {
      list = locations.filter((l) => !n || [l.name, l.city, l.street].some((f) => norm(f).includes(n)));
    }
    if (pos) list = list.map((l) => ({ ...l, km: distanceKm(pos, l) })).sort((a, b) => a.km! - b.km!);
    return list;
  }, [q, pos, pc4]);

  const shown = variant === "compact" && !q && !pos ? results.slice(0, 6) : results;

  function locate() {
    if (!("geolocation" in navigator)) return setGeoMsg("Je browser ondersteunt locatiebepaling niet.");
    setGeoMsg("Locatie bepalen…");
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setPos({ lat: p.coords.latitude, lng: p.coords.longitude });
        setGeoMsg("Gesorteerd op afstand (hemelsbreed). Je locatie wordt niet opgeslagen.");
      },
      () => setGeoMsg("Geen toestemming of locatie niet gevonden. Zoek op plaats of postcode."),
      { timeout: 8000, maximumAge: 300000 },
    );
  }

  return (
    <div>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div role="radiogroup" aria-label="Bestelwijze" className="inline-flex rounded-full bg-white p-1 shadow-[inset_0_0_0_1px_var(--color-lijn)]">
          {(["bezorgen", "afhalen"] as OrderMode[]).map((m) => (
            <button
              key={m}
              role="radio"
              aria-checked={mode === m}
              onClick={() => setMode(m)}
              className={`min-h-11 rounded-full px-5 text-sm font-extrabold capitalize transition-colors ${mode === m ? "bg-nori text-white" : "text-nori hover:bg-rijst"}`}
            >
              {m}
            </button>
          ))}
        </div>
        <label className="relative flex-1">
          <span className="sr-only">Zoek op plaats, vestiging of postcode</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-grijs" size={18} aria-hidden />
          <input
            type="search"
            inputMode="search"
            autoComplete="postal-code"
            value={q}
            onChange={(e) => setQ(e.target.value.slice(0, 60))}
            placeholder="Plaats, vestiging of postcode — bijv. Utrecht of 2514"
            className="field pl-11"
          />
        </label>
        <button type="button" onClick={locate} className="btn btn-ghost">
          <Crosshair size={18} aria-hidden /> Gebruik mijn locatie
        </button>
      </div>
      <p className="mt-3 min-h-6 text-sm text-grijs" aria-live="polite">
        {geoMsg ??
          (pc4
            ? `Indicatie: vestigingen met het dichtstbijzijnde postcodenummer bij ${pc4}. Het bezorggebied wordt gecontroleerd in de officiële bestelomgeving.`
            : `${results.length} ${results.length === 1 ? "vestiging" : "vestigingen"}${q ? ` voor “${q}”` : ""}. Of jouw adres binnen het bezorggebied valt, zie je in de officiële bestelomgeving.`)}
      </p>

      {results.length === 0 ? (
        <p className="mt-6 rounded-[12px] bg-white p-6 font-semibold">
          Geen vestiging gevonden voor “{q}”. Probeer een plaatsnaam, of bekijk <Link className="underline" href="/vestigingen">alle vestigingen</Link>.
        </p>
      ) : (
        <ul className="mt-4 divide-y divide-nori/10 border-y border-nori/10">
          {shown.map((l) => (
            <li key={l.slug} className={`grid gap-3 py-5 sm:grid-cols-[1fr_auto] sm:items-center ${chosen === l.slug ? "bg-white/60" : ""}`}>
              <div>
                <h3 className="text-xl font-extrabold tracking-tight">
                  <Link className="link-underline" href={`/vestigingen/${l.slug}`}>Hayai {l.name}</Link>
                  {l.km != null && <span className="ml-2 text-sm font-semibold text-grijs">{l.km.toFixed(1)} km</span>}
                </h3>
                <p className="text-sm text-grijs">{l.street}, {l.postalCode} {l.city}</p>
                <OpenBadge hours={mode === "bezorgen" ? l.hours.delivery : l.hours.takeaway} label={mode === "bezorgen" ? "Bezorgen" : "Afhalen"} className="mt-1" />
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setLocation(l.slug)}
                  aria-pressed={chosen === l.slug}
                  className={`btn btn-sm ${chosen === l.slug ? "btn-dark" : "btn-ghost"}`}
                >
                  {chosen === l.slug ? "Gekozen" : "Kies"}
                </button>
                <a
                  href={l.orderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track("click_order", { location: l.slug, mode, source: "location_finder" })}
                  className="btn btn-primary btn-sm"
                >
                  Bestel bij {l.name} <ArrowUpRight size={16} aria-hidden />
                  <span className="sr-only">(opent officiële bestelomgeving in nieuw tabblad)</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      )}
      {variant === "compact" && shown.length < results.length && (
        <Link href="/vestigingen" className="btn btn-dark mt-6">Alle {results.length} vestigingen</Link>
      )}
    </div>
  );
}
