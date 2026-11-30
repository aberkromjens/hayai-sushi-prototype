"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROMOTIONS, isPromotionActive, type Promotion } from "@/lib/promotions";
import { formatDateNL } from "@/lib/format";

/**
 * Toont ketenbrede acties alleen zolang ze geldig zijn. Een verlopen actie verdwijnt
 * automatisch (controle in de browser, dus ook op een statisch gebouwde pagina).
 */
export function PromotionBlock({ dark = false }: { dark?: boolean }) {
  const [active, setActive] = useState<Promotion[] | null>(null);
  useEffect(() => setActive(PROMOTIONS.filter((p) => isPromotionActive(p))), []);

  if (active === null) return <div className="min-h-[220px]" aria-hidden />;
  if (active.length === 0)
    return (
      <p className={`rounded-[12px] p-6 font-semibold ${dark ? "bg-white/5" : "bg-white"}`}>
        Op dit moment staan er geen ketenbrede acties op hayaisushi.nl die wij hebben kunnen controleren. Bekijk de acties per vestiging hieronder.
      </p>
    );

  return (
    <>
      {active.map((p) => (
        <article key={p.id} className="grid gap-8 overflow-hidden rounded-[12px] bg-knop p-6 text-white sm:p-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="eyebrow text-white/80">Tijdelijke actie · t/m {formatDateNL(p.validUntil)}</p>
            <h3 className="mt-3 text-[clamp(2.4rem,5vw,4.5rem)]">{p.title}</h3>
            <p className="mt-3 text-lg font-semibold">{p.subtitle}</p>
            {p.rolls && (
              <p className="mt-2 text-white/90">
                Keuze uit:{" "}
                {p.rolls.map((r, i) => (
                  <span key={r.productId}>
                    <Link href={`/menu/${r.productId}`} className="font-extrabold underline decoration-2 underline-offset-4">{r.name}</Link>
                    {i < p.rolls!.length - 2 ? ", " : i === p.rolls!.length - 2 ? " of " : ""}
                  </span>
                ))}
                .
              </p>
            )}
            <a href={p.source} target="_blank" rel="noopener noreferrer" className="btn mt-6 bg-white text-nori hover:bg-rijst">
              Actievoorwaarden op {new URL(p.source).host} <ArrowUpRight size={16} aria-hidden />
            </a>
          </div>
          <div>
            {p.tiers && (
              <ol className="grid grid-cols-3 gap-2" aria-label="Staffel">
                {p.tiers.map((t) => (
                  <li key={t.spend} className="rounded-[12px] bg-white/10 p-4 text-center">
                    <span className="block text-2xl font-black">€{t.spend}</span>
                    <span className="text-sm font-semibold">{t.freeRolls} gratis {t.freeRolls === 1 ? "roll" : "rolls"}</span>
                  </li>
                ))}
              </ol>
            )}
            <ul className="mt-5 space-y-1.5 text-sm text-white/90">
              {p.conditions.map((c) => (
                <li key={c}>· {c}</li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-white/70">Bron: {p.source} — gecontroleerd {formatDateNL(p.checkedAt)}.</p>
          </div>
        </article>
      ))}
    </>
  );
}
