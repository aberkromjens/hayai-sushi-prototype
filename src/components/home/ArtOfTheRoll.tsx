"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { AddToCartButton } from "../AddToCartButton";
import { formatPrice } from "@/lib/format";
import { track } from "@/lib/analytics";

export type ArtRollView = {
  id: string;
  name: string;
  pieces: number | null;
  priceMin: number | null;
  priceMax: number | null;
  image: string;
  ingredientGroups: { label: string | null; items: string[] }[];
  tint: string;
  tintName: string;
  ghost: string;
  availableCount: number;
};

const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * THE ART OF THE ROLL
 * - Standaard (geen JS, reduced motion, mobiel < 768px): gewone verticale lijst — alle info direct leesbaar.
 * - Desktop met beweging: één gepinde "stage"; de scrollpositie stuurt één doorlopende GSAP-tijdlijn (scrub).
 *   Omhoog scrollen speelt de choreografie vanzelf terug. Geen autoplay, geen scroll-blokkade.
 */
export function ArtOfTheRoll({ rolls, totalLocations }: { rolls: ArtRollView[]; totalLocations: number }) {
  const section = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<"list" | "stage">("list");

  useIso(() => {
    const mq = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    const apply = () => setMode(mq.matches ? "stage" : "list");
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;
    (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        if (mode === "list") {
          // Lichte variant: korte, vloeiende transitie per roll (scrub, geen pin).
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
          gsap.utils.toArray<HTMLElement>("[data-roll]").forEach((card) => {
            gsap.fromTo(
              card.querySelector("[data-plate]"),
              { rotate: -24, scale: 0.86 },
              { rotate: 0, scale: 1, ease: "none", scrollTrigger: { trigger: card, start: "top 95%", end: "top 35%", scrub: 0.4 } },
            );
          });
          return;
        }

        const stage = el.querySelector<HTMLElement>("[data-stage]")!;
        const plates = gsap.utils.toArray<HTMLElement>("[data-plate-wrap]");
        const infos = gsap.utils.toArray<HTMLElement>("[data-info]");
        const ghosts = gsap.utils.toArray<HTMLElement>("[data-ghost]");
        const bars = gsap.utils.toArray<HTMLElement>("[data-bar]");
        const glow = el.querySelector<HTMLElement>("[data-glow]")!;
        const counter = el.querySelector<HTMLElement>("[data-counter]")!;
        const n = plates.length;

        gsap.set(plates, { xPercent: 70, rotate: -55, scale: 0.55, autoAlpha: 0 });
        gsap.set(infos, { autoAlpha: 0 });
        gsap.set(ghosts, { autoAlpha: 0, xPercent: 8 });
        gsap.set(glow, { "--tint": rolls[0].tint });

        const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
        plates.forEach((plate, i) => {
          const info = infos[i];
          const lines = info.querySelectorAll("[data-line]");
          const chips = info.querySelectorAll("[data-chip]");
          const at = i * 2; // 1 eenheid binnenkomen, 1 eenheid lezen/uitgaan

          tl.addLabel(`roll-${i}`, at)
            .to(plate, { xPercent: 0, rotate: 0, scale: 1, autoAlpha: 1, duration: 1 }, at)
            .to(plate.querySelector("[data-plate]"), { rotate: 70, duration: 2, ease: "none" }, at)
            .to(ghosts[i], { autoAlpha: 1, xPercent: 0, duration: 1 }, at)
            .set(info, { autoAlpha: 1 }, at + 0.15)
            .fromTo(lines, { yPercent: 115 }, { yPercent: 0, duration: 0.7, stagger: 0.08, ease: "power3.out" }, at + 0.15)
            .fromTo(chips, { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.05, ease: "power2.out" }, at + 0.4)
            .to(glow, { "--tint": rolls[i].tint, duration: 1 }, at)
            .to(bars[i], { scaleX: 1, duration: 2, ease: "none" }, at)
            .call(() => { counter.textContent = String(i + 1).padStart(2, "0"); }, [], at + 0.5);

          if (i < n - 1) {
            const out = at + 1.6;
            tl.to(plate, { xPercent: -75, rotate: 45, scale: 1.25, autoAlpha: 0, duration: 1 }, out)
              .to(ghosts[i], { autoAlpha: 0, xPercent: -8, duration: 0.8 }, out)
              .to(info, { autoAlpha: 0, y: -30, duration: 0.5 }, out)
              .set(info, { y: 0 }, out + 0.5);
          }
        });
        tl.to({}, { duration: 0.6 }); // korte rustpauze op de laatste roll

        let done = false;
        ScrollTrigger.create({
          trigger: stage,
          start: "top top",
          end: () => `+=${n * window.innerHeight * 0.9}`,
          pin: true,
          scrub: 0.6,
          animation: tl,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (!done && self.progress > 0.98) {
              done = true;
              track("scroll_experience_complete", { experience: "art_of_the_roll" });
            }
          },
        });
      }, el);
    })();
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [mode, rolls]);

  const priceLabel = (r: ArtRollView) =>
    r.priceMin == null ? "Prijs per vestiging" : r.priceMin === r.priceMax ? formatPrice(r.priceMin) : `vanaf ${formatPrice(r.priceMin)}`;

  return (
    <section ref={section} id="art-of-the-roll" aria-labelledby="aotr-title" className="on-dark relative bg-nori text-white">
      <div className="container-x pb-10 pt-24 lg:pt-32">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow text-rood">The Art of the Roll</p>
            <h2 id="aotr-title" className="mt-4 max-w-3xl text-[clamp(2.6rem,6vw,5.5rem)]">
              Vijf rolls. <span className="text-white/40">Eén scroll.</span>
            </h2>
          </div>
          <div className="max-w-sm text-white/75">
            <p>Echte rolls van de menukaart, met de officiële ingrediënten. Scroll in je eigen tempo — of sla over.</p>
            <a href="#menu-ontdekken" className="mt-3 inline-flex items-center gap-2 font-extrabold text-white link-underline">
              Sla over, naar het menu <ArrowRight size={16} aria-hidden />
            </a>
          </div>
        </div>
      </div>

      {mode === "stage" ? (
        <div data-stage className="relative h-[100svh] overflow-hidden">
          <div
            data-glow
            aria-hidden
            className="absolute inset-0"
            style={{ background: "radial-gradient(60% 55% at 62% 55%, color-mix(in srgb, var(--tint) 30%, transparent), transparent 70%)" } as React.CSSProperties}
          />
          {rolls.map((r) => (
            <p key={r.id} data-ghost aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center text-[22vw] font-black leading-none tracking-tighter text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.09)]">
              {r.ghost}
            </p>
          ))}

          <div className="container-x relative grid h-full grid-cols-[1fr_1.15fr] items-center gap-8">
            <div className="relative h-[62vh]">
              {rolls.map((r, i) => (
                <div key={r.id} data-info className="absolute inset-0 flex flex-col justify-center">
                  <p className="eyebrow overflow-hidden text-white/60"><span data-line className="block">Roll {String(i + 1).padStart(2, "0")} — {r.pieces} stuks</span></p>
                  <h3 className="mt-4 overflow-hidden pb-[0.08em] text-[clamp(2.8rem,5.6vw,6rem)] leading-[0.9]">
                    <span data-line className="block">{r.name}</span>
                  </h3>
                  <RollIngredients r={r} />
                  <div data-chip className="mt-8 flex flex-wrap items-center gap-4">
                    <span className="text-2xl font-black">{priceLabel(r)}</span>
                    <AddToCartButton id={r.id} name={r.name} />
                    <Link href={`/menu/${r.id}`} className="btn btn-ghost-light">Bekijk roll</Link>
                  </div>
                  <p data-chip className="mt-4 text-sm text-white/50">
                    Bij {r.availableCount} van {totalLocations} vestigingen · prijs kan per vestiging verschillen
                  </p>
                </div>
              ))}
            </div>

            <div className="relative aspect-square max-h-[78vh] w-full justify-self-center">
              {rolls.map((r, i) => (
                <div key={r.id} data-plate-wrap className="absolute inset-0">
                  <div data-plate className="stage-mask relative h-full w-full">
                    <Image
                      src={r.image}
                      alt={`${r.name}: ${r.ingredientGroups.flatMap((g) => g.items).join(", ")}`}
                      fill
                      sizes="(min-width:1280px) 640px, 55vw"
                      priority={i === 0}
                      className="scale-[1.12] object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="container-x absolute inset-x-0 bottom-8">
            <div className="flex items-center gap-5">
              <p className="font-black tabular-nums" aria-hidden>
                <span data-counter>01</span>
                <span className="text-white/40"> / {String(rolls.length).padStart(2, "0")}</span>
              </p>
              <div className="grid flex-1 gap-2" style={{ gridTemplateColumns: `repeat(${rolls.length}, 1fr)` }} aria-hidden>
                {rolls.map((r) => (
                  <span key={r.id} className="h-[3px] overflow-hidden rounded-full bg-white/15">
                    <span data-bar className="block h-full origin-left scale-x-0 bg-rood" />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <ol className="container-x grid gap-16 pb-24">
          {rolls.map((r, i) => (
            <li key={r.id} data-roll className="grid items-center gap-6 md:grid-cols-2">
              <div className="relative mx-auto aspect-square w-full max-w-[460px]">
                <div
                  aria-hidden
                  className="absolute inset-0 rounded-full opacity-40 blur-3xl"
                  style={{ background: `radial-gradient(closest-side, ${r.tint}, transparent)` }}
                />
                <div data-plate className="stage-mask relative h-full w-full">
                  <Image
                    src={r.image}
                    alt={`${r.name}: ${r.ingredientGroups.flatMap((g) => g.items).join(", ")}`}
                    fill
                    sizes="(min-width:768px) 45vw, 92vw"
                    className="scale-[1.12] object-cover"
                  />
                </div>
              </div>
              <div>
                <p className="eyebrow text-white/60">Roll {String(i + 1).padStart(2, "0")} — {r.pieces} stuks</p>
                <h3 className="mt-3 text-5xl">{r.name}</h3>
                <RollIngredients r={r} />
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <span className="mr-2 text-2xl font-black">{priceLabel(r)}</span>
                  <AddToCartButton id={r.id} name={r.name} />
                  <Link href={`/menu/${r.id}`} className="btn btn-ghost-light">Bekijk roll</Link>
                </div>
                <p className="mt-3 text-sm text-white/50">Bij {r.availableCount} van {totalLocations} vestigingen</p>
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

function RollIngredients({ r }: { r: ArtRollView }) {
  return (
    <div className="mt-6 space-y-3">
      {r.ingredientGroups.map((g) => (
        <div key={g.label ?? "ing"}>
          {g.label && <p data-chip className="mb-2 text-xs font-extrabold uppercase tracking-[0.16em] text-white/50">{g.label}</p>}
          <ul className="flex flex-wrap gap-2" aria-label={g.label ? `Ingrediënten ${g.label.toLowerCase()}` : "Ingrediënten"}>
            {g.items.map((it) => (
              <li key={it} data-chip className="rounded-full border border-white/25 px-3.5 py-1.5 text-sm font-semibold">
                {it}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
