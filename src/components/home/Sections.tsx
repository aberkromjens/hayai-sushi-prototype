"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BrushRing } from "../ui";
import { cinemaQuery, useGsapScene } from "@/lib/useGsapScene";
import { PROMOTIONS, isPromotionActive, type Promotion } from "@/lib/promotions";
import { formatDateNL } from "@/lib/format";

/* ───────────────────────── MANIFEST — woorden die met de scroll door het beeld schuiven */
export function Manifesto({ locationCount }: { locationCount: number }) {
  const ref = useRef<HTMLElement>(null);
  useGsapScene(ref, (gsap, _ST, el) => {
    const st = { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.4 };
    gsap.fromTo("[data-m1]", { xPercent: 0 }, { xPercent: -28, ease: "none", scrollTrigger: st });
    gsap.fromTo("[data-m2]", { xPercent: -28 }, { xPercent: 0, ease: "none", scrollTrigger: st });
  });
  const a = "Elke dag verse vis — Elke dag verse groenten — ";
  const b = `Bezorgen — Afhalen — ${locationCount} vestigingen — `;
  return (
    <section ref={ref} aria-label="Merkbelofte" className="relative overflow-hidden bg-inkt py-6 md:py-10">
      <p className="sr-only">Elke dag verse vis, elke dag verse groenten. Bezorgen of afhalen bij {locationCount} vestigingen.</p>
      <div aria-hidden className="-rotate-2 bg-rood py-3 md:py-5">
        <p data-m1 className="display-x whitespace-nowrap text-[clamp(3.5rem,11vw,11rem)] text-white">{a.repeat(4)}</p>
      </div>
      <div aria-hidden className="mt-2 rotate-1 py-2">
        <p data-m2 className="display-x outline-text whitespace-nowrap text-[clamp(3.5rem,11vw,11rem)] text-white [--stroke:1.5px]">{b.repeat(4)}</p>
      </div>
    </section>
  );
}

/* ───────────────────────── MENU-VERKENNING — horizontale compositie, gepind op desktop */
export type CategoryPanel = { name: string; slug: string; count: number; image: string | null; examples: string[] };

export function MenuExplore({ panels, total }: { panels: CategoryPanel[]; total: number }) {
  const ref = useRef<HTMLElement>(null);
  useGsapScene(ref, (gsap, _ST, el) => {
    if (!window.matchMedia(cinemaQuery()).matches) return;
    const track = el.querySelector<HTMLElement>("[data-track]")!;
    // Zonder animatie blijft de sectie horizontaal scrollbaar; alleen de gepinde variant sluit hem af.
    gsap.set(el, { overflowX: "hidden" });
    const dist = () => track.scrollWidth - window.innerWidth;
    const tl = gsap.timeline({
      scrollTrigger: { trigger: el, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
    });
    tl.to(track, { x: () => -dist(), ease: "none" }, 0);
    el.querySelectorAll<HTMLElement>("[data-pimg]").forEach((img) => tl.fromTo(img, { xPercent: -12 }, { xPercent: 12, ease: "none" }, 0));
    tl.fromTo("[data-me-word]", { xPercent: 0 }, { xPercent: -40, ease: "none" }, 0);
  });

  return (
    <section ref={ref} id="menu-ontdekken" aria-labelledby="menu-title" className="relative overflow-y-hidden bg-rijst text-nori md:h-[100svh] md:overflow-x-auto">
      <p data-me-word aria-hidden className="display-x pointer-events-none absolute bottom-[-4vh] left-0 hidden w-full overflow-hidden whitespace-nowrap text-[30vw] text-nori/[0.04] md:block">
        Menu — Menu — Menu
      </p>
      <div data-track className="no-scrollbar relative flex h-full snap-x snap-mandatory items-stretch gap-4 overflow-x-auto px-5 py-16 sm:px-8 md:w-max md:snap-none md:gap-[2vw] md:overflow-visible md:px-[4vw] md:py-[10vh]">
        <div className="flex w-[78vw] shrink-0 snap-start flex-col justify-between md:w-[34vw]">
          <div>
            <p className="tech text-grijs">Hoofdstuk 06 — Het menu</p>
            <h2 id="menu-title" className="display-x mt-6 text-[clamp(4rem,10vw,10rem)]">
              Kies je<br /><span className="text-rood">favoriet.</span>
            </h2>
          </div>
          <div className="mt-8">
            <p className="max-w-sm text-grijs">
              {total} gerechten in {panels.length} categorieën. Bekijk alles zonder eerst een vestiging te kiezen.
            </p>
            <Link href="/menu" className="btn btn-dark mt-6">Naar het volledige menu <ArrowRight size={18} aria-hidden /></Link>
          </div>
        </div>
        {panels.map((p, i) => (
          <Link
            key={p.slug}
            href={`/menu?categorie=${p.slug}`}
            className={`group relative flex w-[78vw] shrink-0 snap-start flex-col justify-end overflow-hidden bg-inkt text-white md:w-[30vw] ${i % 2 ? "md:mt-[8vh]" : "md:mb-[8vh]"}`}
          >
            {p.image && (
              <div className="absolute inset-0 overflow-hidden">
                <div data-pimg className="absolute inset-[-12%]">
                  <Image src={p.image} alt="" fill sizes="(min-width:768px) 36vw, 80vw" className="object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100" />
                </div>
              </div>
            )}
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-inkt via-inkt/30 to-transparent" />
            <div className="relative flex min-h-[58vh] flex-col justify-between p-5 md:min-h-0 md:h-full md:p-[2vw]">
              <div className="flex justify-between">
                <span className="tech">{String(i + 1).padStart(2, "0")}</span>
                <span className="tech">{p.count} gerechten</span>
              </div>
              <div>
                <h3 lang="nl" className="display-x hyphens-auto break-words text-[clamp(2.6rem,4.3vw,5rem)] transition-transform duration-500 group-hover:-translate-y-2">{p.name}</h3>
                <p className="mt-3 text-sm text-white/70">o.a. {p.examples.join(" · ")}</p>
                <span className="mt-4 block h-px origin-left scale-x-0 bg-rood transition-transform duration-500 group-hover:scale-x-100" aria-hidden />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── ACTIES — grafische campagne, alleen geverifieerde acties */
export type DealView = { title: string; text: string; price: string | null; productId: string | null; image: string | null; locations: number; pieces: number | null; contents: string | null };

export function DealsCampaign({ deals, totalLocations }: { deals: DealView[]; totalLocations: number }) {
  const ref = useRef<HTMLElement>(null);
  const [promo, setPromo] = useState<Promotion | null>(null);
  useEffect(() => setPromo(PROMOTIONS.find((p) => isPromotionActive(p)) ?? null), []);
  useGsapScene(ref, (gsap, _ST, el) => {
    gsap.fromTo("[data-d-ring]", { rotate: -40 }, { rotate: 220, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.5 } });
    gsap.fromTo("[data-d-big]", { xPercent: 6 }, { xPercent: -6, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.5 } });
  }, [promo?.id]);

  const [lead, ...rest] = deals;
  return (
    <section ref={ref} aria-labelledby="deals-title" className="on-dark relative overflow-hidden bg-knop text-white">
      <div data-d-ring aria-hidden className="pointer-events-none absolute -right-[18vw] -top-[18vw] w-[70vw] text-white/15">
        <BrushRing className="h-full w-full" strokeWidth={4} />
      </div>
      <div className="relative px-5 py-20 sm:px-8 md:px-[4vw] md:py-[14vh]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <p className="tech">Hoofdstuk 07 — Acties</p>
          <p className="tech text-white/70">Alleen acties van hayaisushi.nl · originele voorwaarden</p>
        </div>
        <h2 id="deals-title" className="display-x mt-6 text-[clamp(4rem,12vw,13rem)]">Deals<br /><span className="outline-text [--stroke:2px]">zonder</span> kleine<br />lettertjes.</h2>

        {promo && (
          <div className="mt-16 grid gap-8 border-t border-white/30 pt-10 md:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="tech">Tijdelijk · t/m {formatDateNL(promo.validUntil)} · alleen via {promo.onlyVia}</p>
              <p className="display-x mt-4 text-[clamp(6rem,22vw,22rem)] leading-[0.75]">3×</p>
              <p className="display-x text-[clamp(2.4rem,5vw,5rem)]">Gratis rolls</p>
              <p className="mt-3 max-w-md text-white/85">{promo.subtitle} Keuze uit {promo.rolls!.map((r) => r.name).join(", ")}.</p>
            </div>
            <div className="self-end">
              <ol className="grid grid-cols-3 border-y border-white/30">
                {promo.tiers!.map((t) => (
                  <li key={t.spend} className="border-r border-white/30 py-5 text-center last:border-r-0">
                    <span className="display-x block text-[clamp(2.4rem,5vw,4.5rem)]">€{t.spend}</span>
                    <span className="tech">{t.freeRolls} gratis</span>
                  </li>
                ))}
              </ol>
              <ul className="mt-4 space-y-1 text-sm text-white/85">{promo.conditions.map((c) => <li key={c}>— {c}</li>)}</ul>
              <a href={promo.source} target="_blank" rel="noopener noreferrer" className="tech mt-4 inline-flex items-center gap-1 underline">Bron &amp; voorwaarden <ArrowUpRight size={12} aria-hidden /></a>
            </div>
          </div>
        )}

        {lead && (
          <div className="mt-16 grid items-end gap-8 border-t border-white/30 pt-10 md:grid-cols-[1fr_0.8fr]">
            <div>
              <p className="tech">Boxactie · menukaart van {lead.locations}/{totalLocations} vestigingen</p>
              <p data-d-big className="display-x mt-4 text-[clamp(5.5rem,19vw,19rem)] leading-[0.75]">{lead.price}</p>
              <p className="display-x mt-2 text-[clamp(2.4rem,5vw,5rem)]">{lead.title}</p>
              <p className="mt-3 max-w-lg text-white/85">“{lead.text}”{lead.contents ? ` — ${lead.pieces} stuks: ${lead.contents}.` : ""}</p>
              {lead.productId && <Link href={`/menu/${lead.productId}`} className="btn mt-6 bg-white text-nori hover:bg-rijst">Bekijk de box <ArrowRight size={18} aria-hidden /></Link>}
            </div>
            {lead.image && (
              <div className="relative aspect-square w-full overflow-hidden rounded-full bg-inkt">
                <Image src={lead.image} alt={`${lead.title} — productfoto`} fill sizes="(min-width:768px) 40vw, 90vw" className="scale-[1.25] object-cover" />
              </div>
            )}
          </div>
        )}

        <ul className="mt-16 grid border-t border-white/30 md:grid-cols-2">
          {rest.map((d, i) => (
            <li key={d.title} className="flex items-end justify-between gap-6 border-b border-white/30 py-6 md:odd:border-r md:odd:pr-8 md:even:pl-8">
              <div>
                <span className="tech text-white/70">{String(i + 2).padStart(2, "0")} · {d.locations}/{totalLocations} vestigingen</span>
                <p className="display-x mt-2 text-[clamp(2rem,3.4vw,3.4rem)]">{d.productId ? <Link className="hover:underline" href={`/menu/${d.productId}`}>{d.title}</Link> : d.title}</p>
                <p className="text-sm text-white/80">“{d.text}”</p>
              </div>
              {d.price && <span className="display-x shrink-0 text-[clamp(2.4rem,4vw,4rem)]">{d.price}</span>}
            </li>
          ))}
        </ul>
        <Link href="/acties" className="btn mt-10 border-2 border-white bg-transparent hover:bg-white hover:text-nori">Acties per vestiging</Link>
      </div>
    </section>
  );
}

/* ───────────────────────── MERKVERHAAL — beeld en tekst bewegen los; beeld groeit uit tot fullscreen */
export function BrandStory({ images, growImage, locationCount }: { images: { src: string; alt: string }[]; growImage: { src: string; alt: string }; locationCount: number }) {
  const ref = useRef<HTMLElement>(null);
  const growRef = useRef<HTMLDivElement>(null);
  useGsapScene(ref, (gsap, _ST, el) => {
    const st = { trigger: el.querySelector("[data-story]"), start: "top bottom", end: "bottom top", scrub: 0.5 };
    gsap.fromTo("[data-year]", { xPercent: 8 }, { xPercent: -14, ease: "none", scrollTrigger: st });
    el.querySelectorAll<HTMLElement>("[data-par]").forEach((n) => gsap.fromTo(n, { yPercent: +n.dataset.par! }, { yPercent: -+n.dataset.par!, ease: "none", scrollTrigger: st }));
    if (window.matchMedia(cinemaQuery()).matches) {
      gsap.timeline({ scrollTrigger: { trigger: growRef.current, start: "top top", end: "+=140%", pin: true, scrub: 0.6 } })
        .fromTo("[data-grow]", { clipPath: "inset(28% 34% 28% 34%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.inOut" }, 0)
        .fromTo("[data-grow-img]", { scale: 1.4 }, { scale: 1, ease: "power2.inOut" }, 0)
        .fromTo("[data-grow-text] > *", { yPercent: 120 }, { yPercent: 0, stagger: 0.1, ease: "power3.out", duration: 0.4 }, 0.55);
    }
  });

  return (
    <section ref={ref} aria-labelledby="story-title" className="relative overflow-hidden bg-rijst text-nori">
      <div data-story className="relative px-5 py-24 sm:px-8 md:px-[4vw] md:py-[16vh]">
        <p data-year aria-hidden className="display-x outline-text pointer-events-none absolute left-0 top-[8vh] whitespace-nowrap text-[38vw] text-nori/25 [--stroke:1.5px]">2016</p>
        <div className="relative grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5 md:col-start-1 md:pt-[24vh]">
            <p className="tech text-grijs">Hoofdstuk 08 — Over Hayai</p>
            <h2 id="story-title" className="display-x mt-6 text-[clamp(3.6rem,8vw,8rem)]">Hayai<br />betekent<br /><span className="text-rood">snel.</span></h2>
            <div className="mt-8 max-w-md space-y-4 text-lg">
              <p>Hayai Sushi begon in 2016 met een eerste vestiging in Den Haag en werkt sinds 2018 met franchisenemers. Vandaag bestel je bij {locationCount} vestigingen.</p>
              <p className="text-grijs">“Gewoon de beste ingrediënten. Elke dag verse vis, elke dag verse groenten.” — merkbelofte van Hayai Sushi.</p>
            </div>
            <Link href="/over-hayai" className="btn btn-dark mt-8">Meer over Hayai</Link>
          </div>
          <div className="relative grid grid-cols-2 gap-4 md:col-span-6 md:col-start-7">
            {images.map((img, i) => (
              <div key={img.src} data-par={i % 2 ? 18 : 6} className={`relative aspect-[3/4] overflow-hidden bg-inkt ${i % 2 ? "mt-[16vh]" : ""} ${i === 2 ? "col-span-2 aspect-[16/9]" : ""}`}>
                <Image src={img.src} alt={img.alt} fill sizes="(min-width:768px) 25vw, 45vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div ref={growRef} className="relative h-[80svh] bg-rijst md:h-[100svh]">
        <div data-grow className="on-dark absolute inset-0 overflow-hidden bg-inkt">
          <div data-grow-img className="absolute inset-0">
            <Image src={growImage.src} alt={growImage.alt} fill sizes="100vw" className="object-cover opacity-80" />
          </div>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-inkt/90 via-transparent to-transparent" />
          <div data-grow-text className="absolute inset-x-0 bottom-0 overflow-hidden px-5 pb-10 text-white sm:px-8 md:px-[4vw] md:pb-[8vh]">
            <p className="tech">{locationCount} vestigingen in Nederland</p>
            <p className="display-x text-[clamp(4rem,14vw,15rem)]">Find your Hayai.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
