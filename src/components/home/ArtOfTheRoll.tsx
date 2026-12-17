"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { AddToCartButton } from "../AddToCartButton";
import { RollVisual } from "./RollVisual";
import { cinemaQuery, useGsapScene } from "@/lib/useGsapScene";
import { drawFrame, loadSequence } from "@/lib/sequence";
import { track } from "@/lib/analytics";
import type { ChapterTheme, RollAssets, SplitMode } from "@/lib/rolls";

export type ChapterView = {
  id: string;
  index: number;
  total: number;
  name: string;
  pieces: number | null;
  priceLabel: string;
  image: string;
  groups: { label: string | null; items: string[] }[];
  theme: ChapterTheme;
  bg: string;
  nextBg: string;
  accent: string;
  align: "left" | "right" | "center";
  split: SplitMode;
  ghost: string;
  neon?: boolean;
  assets?: RollAssets;
  availableCount: number;
  totalLocations: number;
};

const SCENES = ["Reveal", "Rotatie", "Exploded view", "Assembled", "Volgende"];

/**
 * THE ART OF THE ROLL — V2
 * Desktop (≥900px, beweging toegestaan): elk hoofdstuk is een gepinde scène met één scrub-tijdlijn:
 *   01 reveal → 02 rotatie + camerakanteling → 03 deconstructie → 04 reassembly + bestel-info → 05 transitie.
 *   Elk hoofdstuk heeft een eigen thema, compositie, binnenkomst en splitsrichting.
 * Mobiel: zelfde identiteit, lichte scrub-variant zonder pin. Reduced motion: statisch, alles leesbaar.
 */
export function ArtOfTheRoll({ chapters }: { chapters: ChapterView[] }) {
  return (
    <section id="art-of-the-roll" aria-labelledby="aotr-title" className="relative bg-inkt text-white">
      <div className="on-dark relative overflow-hidden border-t border-white/10 px-5 pb-16 pt-28 sm:px-8 lg:px-12 lg:pb-24 lg:pt-40">
        <div className="grid-lines pointer-events-none absolute inset-0 text-white" aria-hidden />
        <p className="tech text-white/50">Hoofdstuk 00 — Signature experience</p>
        <h2 id="aotr-title" className="display-x relative mt-6 text-[clamp(4rem,15vw,15rem)]">
          <span className="mask-line"><span>The art</span></span>
          <span className="mask-line"><span className="outline-text text-rood [--stroke:2px]">of the roll</span></span>
        </h2>
        <div className="relative mt-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <p className="max-w-md text-white/70">
            {chapters.length} rolls van de officiële menukaart. Draai, ontleed en zet ze weer in elkaar — in jouw scrolltempo.
          </p>
          <a href="#menu-ontdekken" className="tech inline-flex items-center gap-2 text-white hover:text-rood">
            Sla de ervaring over <ArrowRight size={14} aria-hidden />
          </a>
        </div>
      </div>
      {chapters.map((c) => (
        <Chapter key={c.id} c={c} />
      ))}
    </section>
  );
}

function Chapter({ c }: { c: ChapterView }) {
  const ref = useRef<HTMLElement>(null);
  const dark = c.theme !== "light";
  const framed = c.theme !== "ink";

  useGsapScene(
    ref,
    (gsap, ScrollTrigger, el) => {
      const cinema = window.matchMedia(cinemaQuery()).matches;
      const visual = el.querySelector<HTMLElement>("[data-visual]")!;
      const slices = gsap.utils.toArray<HTMLElement>(el.querySelectorAll("[data-slice]"));
      const rotors = el.querySelectorAll("[data-rv-rotor]");
      const tilt = el.querySelector("[data-rv-tilt]");

      if (!cinema) {
        // Lichte variant (mobiel): korte scrub-rotatie + mini-explode bij het passeren.
        gsap.timeline({ scrollTrigger: { trigger: visual, start: "top 90%", end: "bottom 20%", scrub: 0.4 } })
          .fromTo(rotors, { rotate: -30 }, { rotate: 40, ease: "none" }, 0)
          .to(slices, { yPercent: (i) => (c.split === "y" ? (i - 2) * 4 : 0), xPercent: (i) => (c.split !== "y" ? (i % 2 ? 4 : -4) : 0), ease: "sine.inOut", yoyo: true, repeat: 1, duration: 0.5 }, 0);
        return;
      }

      const solid = el.querySelector("[data-name-solid]");
      const outline = el.querySelector("[data-name-outline]");
      const lines = el.querySelectorAll("[data-name-solid] [data-line]");
      const ghost = el.querySelector("[data-ghost]");
      const ings = el.querySelectorAll("[data-ing]");
      const info = el.querySelector("[data-info]");
      const tech = el.querySelectorAll("[data-tech]");
      const sceneLabel = el.querySelector<HTMLElement>("[data-scene]");
      const bar = el.querySelector("[data-bar]");
      const neon = el.querySelectorAll("[data-neon]");
      const canvas = el.querySelector<HTMLCanvasElement>("[data-rv-seq]");
      const seq = canvas ? loadSequence(canvas.dataset.pattern!, +canvas.dataset.frames!) : null;

      // binnenkomst verschilt per hoofdstuk
      const entry =
        c.split === "y" ? { xPercent: c.align === "right" ? 45 : -45, yPercent: 12, rotate: -38, scale: 0.55 }
        : c.split === "x" ? { scale: 0.2, rotate: 110 }
        : { xPercent: -50, yPercent: -10, rotate: 30, scale: 0.65 };
      const dir = c.index % 2 ? -1 : 1;

      gsap.set(visual, { ...entry, autoAlpha: 0 });
      gsap.set(ings, { autoAlpha: 0, x: c.align === "right" ? -24 : 24 });
      gsap.set(info, { autoAlpha: 0, y: 40 });
      gsap.set(outline, { autoAlpha: 0 });
      gsap.set(lines, { yPercent: 110 });

      const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
      const scene = (i: number) => () => { if (sceneLabel) sceneLabel.textContent = `0${i + 1} — ${SCENES[i]}`; };

      // 01 REVEAL
      tl.addLabel("reveal", 0)
        .to(visual, { xPercent: 0, yPercent: 0, rotate: 0, scale: 1, autoAlpha: 1, duration: 1, ease: "power3.out" }, 0)
        .to(lines, { yPercent: 0, duration: 0.7, stagger: 0.08, ease: "power3.out" }, 0.1)
        .fromTo(ghost, { xPercent: 12 * dir, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: 1 }, 0)
        .fromTo(tech, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, stagger: 0.05, duration: 0.4 }, 0.3)
        .fromTo(neon, { scaleY: 0 }, { scaleY: 1, duration: 0.8, stagger: 0.1, ease: "power3.out" }, 0.1)
        .call(scene(0), [], 0.01)
        // 02 ROTATIE — product draait, camera kantelt, typografie beweegt los van het product (parallax)
        .addLabel("rotate", 1)
        .call(scene(1), [], 1.01)
        .to(rotors, { rotate: 150 * dir, duration: 1.4, ease: "none" }, 1)
        .to(tilt, { rotateX: 32, rotateY: -16 * dir, duration: 0.7, ease: "sine.inOut" }, 1)
        .to(tilt, { rotateX: 0, rotateY: 0, duration: 0.7, ease: "sine.inOut" }, 1.7)
        .to(solid, { xPercent: -10 * dir, duration: 1.4, ease: "none" }, 1)
        .to(outline, { autoAlpha: 1, xPercent: 8 * dir, duration: 1.4, ease: "none" }, 1)
        .to(ghost, { xPercent: -18 * dir, duration: 3.2, ease: "none" }, 1)
        // 03 DECONSTRUCTIE — segmenten bewegen uit elkaar; geverifieerde ingrediënten verschijnen
        .addLabel("explode", 2.4)
        .call(scene(2), [], 2.41)
        .to(slices, {
          yPercent: (i) => (c.split === "y" ? (i - 2) * 15 : c.split === "grid" ? (i < 2 ? -13 : 13) : (i % 2 ? 7 : -7)),
          xPercent: (i) => (c.split === "x" ? (i - 2) * 17 : c.split === "grid" ? (i % 2 ? 13 : -13) : (i % 2 ? 5 : -5)),
          rotate: (i) => (i % 2 ? 4 : -4) * (c.split === "grid" ? 2 : 1),
          duration: 0.9,
          ease: "power3.out",
          stagger: { each: 0.04, from: "center" },
        }, 2.4)
        .to(visual, { scale: 0.9, duration: 0.9 }, 2.4)
        .to(solid, { autoAlpha: 0.12, duration: 0.5 }, 2.4)
        .to(ings, { autoAlpha: 1, x: 0, stagger: 0.07, duration: 0.5, ease: "power2.out" }, 2.55)
        // 04 REASSEMBLY — terug naar één roll, typografie verandert, bestelinfo verschijnt
        .addLabel("assemble", 3.5)
        .call(scene(3), [], 3.51)
        .to(slices, { yPercent: 0, xPercent: 0, rotate: 0, duration: 0.8, ease: "power3.inOut", stagger: { each: 0.03, from: "edges" } }, 3.5)
        .to(visual, { scale: 1, duration: 0.8 }, 3.5)
        .to(outline, { autoAlpha: 0, duration: 0.4 }, 3.5)
        .to(solid, { autoAlpha: 1, xPercent: 0, duration: 0.6 }, 3.6)
        .to(ings, { autoAlpha: 0, duration: 0.4 }, 3.6)
        .to(info, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power3.out" }, 3.8)
        // 05 TRANSITIE — product verlaat het beeld, achtergrond kleurt naar het volgende hoofdstuk
        .addLabel("next", 4.6)
        .call(scene(4), [], 4.61)
        .to(visual, c.split === "x" ? { scale: 1.9, autoAlpha: 0, duration: 0.9, ease: "power2.in" } : { yPercent: -70, rotate: 25 * dir, autoAlpha: 0, duration: 0.9, ease: "power2.in" }, 4.6)
        .to([solid, ghost, info, ings, tech], { autoAlpha: 0, y: -30, duration: 0.6, stagger: 0.02 }, 4.6)
        .to(el, { backgroundColor: c.nextBg, duration: 0.9, ease: "none" }, 4.6)
        .to(bar, { scaleX: 1, duration: 5.5, ease: "none" }, 0);

      if (canvas && seq) {
        // Fotoreeks beschikbaar: canvas neemt de rotatie over in scène 02.
        const st = { f: 0 };
        tl.to(canvas, { autoAlpha: 1, duration: 0.2 }, 1).to(rotors, { autoAlpha: 0, duration: 0.2 }, 1)
          .to(st, { f: seq.length - 1, duration: 1.4, ease: "none", onUpdate: () => drawFrame(canvas, seq, st.f) }, 1)
          .to(canvas, { autoAlpha: 0, duration: 0.2 }, 2.4).to(rotors, { autoAlpha: 1, duration: 0.2 }, 2.4);
      }

      let done = false;
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: () => `+=${window.innerHeight * 3.6}`,
        pin: true,
        scrub: 0.7,
        animation: tl,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (!done && c.index === c.total - 1 && self.progress > 0.97) {
            done = true;
            track("scroll_experience_complete", { experience: "art_of_the_roll_v2" });
          }
        },
      });
    },
    [c.id],
  );

  const num = String(c.index + 1).padStart(2, "0");
  const visualPos =
    c.align === "right" ? "md:right-[3vw] md:top-1/2 md:-translate-y-1/2"
    : c.align === "left" ? "md:left-[3vw] md:top-1/2 md:-translate-y-1/2"
    : "md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2";
  const namePos =
    c.align === "right" ? "md:left-[4vw] md:top-[20vh] md:text-left"
    : c.align === "left" ? "md:right-[4vw] md:top-[20vh] md:text-right"
    : "md:inset-x-0 md:top-1/2 md:-translate-y-1/2 md:text-center";
  const sidePos = c.align === "left" ? "md:right-[4vw] md:items-end md:text-right" : "md:left-[4vw]";
  const ingPos = c.align === "right" ? "md:left-[4vw] md:bottom-[30vh]" : c.align === "left" ? "md:right-[4vw] md:bottom-[30vh] md:text-right" : "md:left-[4vw] md:bottom-[13vh] md:w-[42vw] md:columns-2 md:gap-8";
  const nameSize = c.align === "center" ? "md:text-[clamp(5rem,11vw,13rem)]" : "md:text-[clamp(4.5rem,9.5vw,11rem)]";
  const nameLines = c.align === "center" ? [c.name] : splitName(c.name);

  return (
    <article
      ref={ref}
      id={`roll-${c.id}`}
      aria-labelledby={`roll-title-${c.id}`}
      className={`relative overflow-hidden ${dark ? "on-dark text-white" : "text-nori"} md:h-[100svh]`}
      style={{ backgroundColor: c.bg }}
    >
      {/* sfeer: accentgloed, raster, neon */}
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(45% 50% at ${c.align === "left" ? "30%" : c.align === "right" ? "70%" : "50%"} 52%, color-mix(in srgb, ${c.accent} ${dark ? 26 : 14}%, transparent), transparent 72%)` }} />
      <div aria-hidden className={`grid-lines pointer-events-none absolute inset-0 ${dark ? "text-white" : "text-nori"}`} />
      {c.neon && (
        <>
          <span data-neon aria-hidden className="neon pointer-events-none absolute left-[12vw] top-[12%] hidden h-[62%] w-[6px] origin-top md:block" />
          <span data-neon aria-hidden className="neon pointer-events-none absolute right-[12vw] top-[26%] hidden h-[52%] w-[6px] origin-bottom md:block" />
        </>
      )}
      <p data-ghost aria-hidden className={`display-x pointer-events-none absolute inset-x-0 top-1/2 hidden -translate-y-1/2 select-none text-center text-[34vw] leading-none md:block ${dark ? "text-white/[0.05]" : "text-nori/[0.05]"}`}>
        {c.ghost}
      </p>

      <div className="relative px-5 py-16 sm:px-8 md:static md:h-full md:p-0">
        {/* technische labels */}
        <div className={`flex flex-col gap-1 md:absolute md:top-[12vh] ${sidePos}`}>
          <p data-tech className="tech opacity-60">N°{num} / {String(c.total).padStart(2, "0")} — The art of the roll</p>
          <p data-tech className="tech opacity-60">{c.pieces} stuks · bij {c.availableCount}/{c.totalLocations} vestigingen</p>
          <p data-tech data-scene className="tech hidden text-rood md:block" aria-hidden>01 — Reveal</p>
        </div>

        {/* naam: massief (achter het product) */}
        <h3 id={`roll-title-${c.id}`} className={`display-x relative z-0 mt-4 text-[clamp(3.6rem,19vw,7rem)] md:absolute md:mt-0 ${namePos} ${nameSize}`}>
          <span data-name-solid className="block">
            {nameLines.map((l) => (
              <span key={l} className="mask-line"><span data-line>{l}</span></span>
            ))}
          </span>
        </h3>

        {/* product */}
        <div className={`relative z-10 mx-auto my-8 w-[min(92vw,520px)] md:absolute md:my-0 md:w-[min(74vh,50vw)] ${visualPos}`}>
          <div data-visual>
          <RollVisual src={c.image} alt={`${c.name} van Hayai Sushi: ${c.groups.flatMap((g) => g.items).join(", ")}`} split={c.split} framed={framed} assets={c.assets} />
          </div>
        </div>

        {/* naam: omlijnd (vóór het product) — gelaagde typografie */}
        <p aria-hidden className={`display-x pointer-events-none absolute z-20 hidden md:block ${namePos} ${nameSize} outline-text ${c.theme === "red" ? "text-white" : "text-rood"} [--stroke:1.5px]`}>
          <span data-name-outline className="block opacity-0">
            {nameLines.map((l) => <span key={l} className="block pb-[0.04em]">{l}</span>)}
          </span>
        </p>

        {/* ingrediënten (exploded view) */}
        <div className={`z-30 md:absolute ${ingPos}`}>
          <p data-ing className="tech mb-3 opacity-60">Exploded view · ingrediënten volgens hayaisushi.nl</p>
          {c.groups.map((g) => (
            <div key={g.label ?? "ing"} className="mb-3">
              {g.label && <p data-ing className="tech mb-1 text-rood">{g.label}</p>}
              <ol className="space-y-1">
                {g.items.map((it, i) => (
                  <li data-ing key={it} className={`flex items-baseline gap-3 border-t pt-1 ${dark ? "border-white/20" : "border-nori/20"} ${c.align === "left" ? "md:flex-row-reverse" : ""}`}>
                    <span className="tech opacity-50">{String(i + 1).padStart(2, "0")}</span>
                    <span className="display-x text-[clamp(1.4rem,2.2vw,2.2rem)] leading-none">{it}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>

        {/* bestelinfo (reassembly) */}
        <div data-info className={`z-30 mt-8 flex flex-wrap items-end gap-4 md:absolute md:bottom-[9vh] md:mt-0 ${c.align === "left" ? "md:right-[4vw] md:justify-end" : c.align === "right" ? "md:left-[4vw]" : "md:right-[4vw] md:justify-end"}`}>
          <p className="display-x mr-2 text-[clamp(3rem,6vw,5.5rem)] leading-none">{c.priceLabel}</p>
          <AddToCartButton id={c.id} name={c.name} className={c.theme === "red" ? "!bg-nori hover:!bg-black" : ""} />
          <Link href={`/menu/${c.id}`} className={`btn ${dark ? "btn-ghost-light" : "btn-ghost"}`}>Bekijk roll</Link>
        </div>

        {/* voortgang + overslaan */}
        <div className="z-30 mt-10 flex items-center gap-4 md:absolute md:inset-x-[4vw] md:bottom-[4vh] md:mt-0">
          <span className="tech tabular-nums">{num}/{String(c.total).padStart(2, "0")}</span>
          <span className={`relative h-px flex-1 ${dark ? "bg-white/20" : "bg-nori/20"}`} aria-hidden>
            <span data-bar className="absolute inset-0 origin-left scale-x-0 bg-rood" />
          </span>
          <a href="#menu-ontdekken" className="tech inline-flex items-center gap-1 hover:text-rood">
            Overslaan <ArrowDown size={12} aria-hidden />
          </a>
        </div>
      </div>
    </article>
  );
}

/** "Softshell dragon roll" → ["Softshell", "dragon roll"] voor een sterke 2-regelige compositie. */
function splitName(name: string) {
  const w = name.split(" ");
  if (w.length <= 2) return w.length === 2 && name.length > 12 ? w : [name];
  const mid = Math.ceil(w.length / 2);
  return [w.slice(0, mid - 1 || 1).join(" "), w.slice(mid - 1 || 1).join(" ")];
}
