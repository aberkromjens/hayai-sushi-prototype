"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { BrushRing } from "../ui";
import { useGsapScene } from "@/lib/useGsapScene";
import type { Product } from "@/lib/content";
import { formatPrice } from "@/lib/format";

/**
 * HERO V2 — gelaagde, asymmetrische compositie.
 *   laag 1  achtergrond (inkt) + raster + neon
 *   laag 2  "HAYAI" — massief, bijna schermbreed, ACHTER het product
 *   laag 3  de California roll (officiële foto), groot, zwevend, met penseelring
 *   laag 4  "SUSHI" — rode omlijning, VÓÓR het product
 *   laag 5  technische labels, claim, bestelknoppen
 * Entree = pure CSS (start bij de eerste paint, wacht nergens op). Scroll = GSAP scrub.
 * Alleen bestaande merkclaims en neutrale teksten.
 */
export function Hero({ product, locationCount }: { product: Product; locationCount: number }) {
  const root = useRef<HTMLElement>(null);

  useGsapScene(root, (gsap, _ST, el) => {
    gsap
      .timeline({ scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.5 } })
      .fromTo("[data-h-back]", { xPercent: 0 }, { xPercent: -22, ease: "none" }, 0)
      .fromTo("[data-h-front]", { xPercent: 0 }, { xPercent: 26, ease: "none" }, 0)
      .fromTo("[data-h-roll]", { rotate: 0, scale: 1, yPercent: 0 }, { rotate: 42, scale: 1.45, yPercent: 30, ease: "none" }, 0)
      .fromTo("[data-h-ring]", { rotate: 0, scale: 1 }, { rotate: -60, scale: 1.6, ease: "none" }, 0)
      .fromTo("[data-h-meta]", { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -60, ease: "none" }, 0);
  });

  return (
    <section ref={root} aria-labelledby="hero-title" className="on-dark relative isolate min-h-[100svh] overflow-hidden bg-inkt text-white">
      {/* laag 1 */}
      <div aria-hidden className="h-bg absolute inset-0" style={{ background: "radial-gradient(60% 55% at 62% 55%, rgba(229,41,49,.22), transparent 70%)" }} />
      <div aria-hidden className="grid-lines pointer-events-none absolute inset-0 text-white" />
      <span aria-hidden className="neon h-neon absolute right-[5vw] top-[52%] z-20 hidden h-[30%] w-[4px] origin-top lg:block" />

      <h1 id="hero-title" className="sr-only">Hayai Sushi — sushi, poké bowls en sushiboxen bezorgen of afhalen</h1>

      {/* laag 2: HAYAI (achter) */}
      <div data-h-back aria-hidden className="absolute inset-x-0 top-[14svh] z-0 px-[3vw] md:top-[16svh]">
        <p className="display-x mask-line text-[31vw] text-white md:text-[27vw]"><span className="h-mask">Hayai</span></p>
      </div>

      {/* laag 3: product */}
      <div className="absolute left-1/2 top-[50svh] z-10 w-[min(118vw,640px)] -translate-x-1/2 -translate-y-1/2 md:left-[58%] md:top-[54svh] md:w-[min(64vw,980px)]">
        <div className="h-roll-in">
          <div data-h-roll className="relative aspect-square">
            <div data-h-ring className="absolute inset-[2%] text-rood">
              <BrushRing className="h-ring h-full w-full" strokeWidth={5} />
            </div>
            <div className="h-float stage-mask-low absolute inset-[4%]">
              <Image
                src={product.image!}
                alt={`${product.name} van Hayai Sushi: ${product.description.join(", ")}`}
                fill
                priority
                sizes="(min-width: 768px) 64vw, 118vw"
                className="scale-[1.4] object-cover object-[50%_68%]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* laag 4: SUSHI (vóór) */}
      <div data-h-front aria-hidden className="pointer-events-none absolute inset-x-0 top-[44svh] z-20 px-[3vw] text-right md:top-auto md:bottom-[6svh]">
        <p className="display-x mask-line outline-text text-[31vw] text-rood [--stroke:2px] md:text-[27vw] md:[--stroke:3px]"><span className="h-mask" style={{ animationDelay: "140ms" }}>Sushi</span></p>
      </div>

      {/* laag 5: meta + acties */}
      <div data-h-meta className="relative z-30 flex min-h-[100svh] flex-col justify-end gap-6 px-5 pb-8 pt-24 sm:px-8 md:justify-between md:px-[4vw] md:pb-[5svh] md:pt-[10.5svh]">
        <div className="h-meta-in hidden justify-between md:flex">
          <div className="tech space-y-1 text-white/70">
            <p>Est. 2016 — Den Haag</p>
            <p>{locationCount} vestigingen · bezorgen &amp; afhalen</p>
          </div>
          <div className="tech space-y-1 text-right text-white/70">
            <p>N°01 — {product.name}</p>
            <p>{product.pieces} stuks · {formatPrice(product.priceMin)}</p>
          </div>
        </div>

        <div className="h-meta-in grid gap-5 md:max-w-[34vw]" style={{ animationDelay: "650ms" }}>
          <p className="text-lg font-semibold leading-snug md:text-xl">
            De voordeligste sushi. <span className="text-white/60">Elke dag verse vis, elke dag verse groenten.</span>
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/vestigingen" className="btn btn-primary">
              <MapPin size={18} aria-hidden /> Bestel nu
            </Link>
            <Link href="/menu" className="btn btn-ghost-light">
              Bekijk het menu <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>
          <a href="#art-of-the-roll" className="tech group hidden items-center gap-3 text-white/60 hover:text-white md:inline-flex">
            <span className="relative block h-10 w-px overflow-hidden bg-white/25" aria-hidden>
              <span className="h-scroll absolute inset-x-0 top-0 h-1/3 bg-rood" />
            </span>
            Scroll — The art of the roll
          </a>
        </div>
      </div>

      <style>{`
        .h-bg { animation: fadeIn 1.1s ease both; }
        .h-mask { display:block; animation: maskUp 1s var(--ease-hayai) both; animation-delay: 60ms; }
        .h-roll-in { animation: rollIn 1.3s var(--ease-hayai) both; animation-delay: 180ms; }
        .h-float { animation: floatY 7s ease-in-out 1.6s infinite; }
        .h-ring [data-ring] { stroke-dasharray: 1; animation: drawRing 1.4s var(--ease-hayai) both; animation-delay: 500ms; }
        .h-neon { animation: neonIn 1s var(--ease-hayai) both; animation-delay: 700ms; }
        .h-meta-in { animation: fadeIn .8s ease both; animation-delay: 800ms; }
        .h-scroll { animation: scrollDot 1.8s ease-in-out infinite; }
        @keyframes neonIn { from { transform: scaleY(0); } to { transform: none; } }
        @keyframes scrollDot { 0% { transform: translateY(-100%); } 100% { transform: translateY(300%); } }
        @media (prefers-reduced-motion: reduce) { .h-float, .h-scroll { animation: none; } }
      `}</style>
    </section>
  );
}
