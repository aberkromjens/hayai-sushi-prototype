"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowDown, MapPin } from "lucide-react";
import { BrushRing } from "../ui";
import type { Product } from "@/lib/content";

/**
 * Cinematic hero. Intro = pure CSS (start direct bij eerste paint, geen wachten op JS).
 * Scroll = GSAP ScrollTrigger (scrub), alleen bij voldoende beweging-voorkeur.
 */
export function Hero({ product, locationCount }: { product: Product; locationCount: number }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ctx: { revert: () => void } | undefined;
    let cancelled = false; // voorkomt een "wees"-tijdlijn als het effect al is opgeruimd (StrictMode/navigatie)
    (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.5 },
        });
        // fromTo: expliciete beginwaarden, zodat een herstelde scrollpositie nooit de "rust"-stand verandert
        tl.fromTo("[data-hero-plate]", { rotate: 0, scale: 1, yPercent: 0 }, { rotate: 38, scale: 1.18, yPercent: 18, ease: "none" }, 0)
          .fromTo("[data-hero-ring]", { rotate: 0, scale: 1, opacity: 1 }, { rotate: -28, scale: 1.3, opacity: 0.35, ease: "none" }, 0)
          .fromTo("[data-hero-copy]", { yPercent: 0, opacity: 1 }, { yPercent: -18, opacity: 0.15, ease: "none" }, 0);
      }, el);
    })();
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <section ref={root} className="on-dark grain relative isolate overflow-hidden bg-nori text-white" aria-labelledby="hero-title">
      <div className="container-x relative grid min-h-[100svh] items-center gap-2 pb-24 pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pt-24">
        <div data-hero-copy className="relative z-10 order-2 lg:order-1">
          <p className="eyebrow hero-in text-rood" style={{ animationDelay: "60ms" }}>
            Sushi · Poké bowls · Boxen
          </p>
          <h1 id="hero-title" className="mt-5 text-[clamp(3.1rem,9.2vw,8.4rem)] leading-[0.88]">
            <span className="block overflow-hidden pb-[0.06em]"><span className="hero-line block" style={{ animationDelay: "80ms" }}>Verse sushi,</span></span>
            <span className="block overflow-hidden pb-[0.06em]"><span className="hero-line block" style={{ animationDelay: "170ms" }}>snel bij <span className="text-rood">jou.</span></span></span>
          </h1>
          <p className="hero-in mt-6 max-w-md text-lg text-white/80 lg:text-xl" style={{ animationDelay: "320ms" }}>
            De voordeligste sushi. Elke dag verse vis, elke dag verse groenten — bezorgd of om af te halen bij {locationCount} vestigingen.
          </p>
          <div className="hero-in mt-8 flex flex-wrap gap-3" style={{ animationDelay: "420ms" }}>
            <Link href="/vestigingen" className="btn btn-primary">
              <MapPin size={18} aria-hidden /> Kies je vestiging
            </Link>
            <Link href="/menu" className="btn btn-ghost-light">Bekijk het menu</Link>
          </div>
          <p className="hero-in mt-5 text-sm text-white/60" style={{ animationDelay: "500ms" }}>
            Bezorgen of afhalen · bestellen in een paar klikken
          </p>
        </div>

        <div className="relative order-1 mx-auto aspect-square w-[min(72vw,440px)] lg:order-2 lg:w-[min(46vw,680px)]">
          <div data-hero-ring className="absolute inset-[-4%] text-rood">
            <BrushRing className="hero-ring h-full w-full" strokeWidth={9} />
          </div>
          <div data-hero-plate className="absolute inset-[9%]">
            <div className="hero-plate stage-mask relative h-full w-full">
              <Image
                src={product.image!}
                alt={`${product.name} van Hayai Sushi: ${product.description.join(", ")}`}
                fill
                priority
                sizes="(min-width:1024px) 46vw, 72vw"
                className="scale-[1.12] object-cover"
              />
            </div>
          </div>
          <p className="absolute bottom-[4%] right-0 rounded-full bg-white px-4 py-2 text-sm font-extrabold text-nori shadow-lg hero-in" style={{ animationDelay: "650ms" }}>
            {product.name} · {product.pieces} stuks
          </p>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center">
        <a href="#art-of-the-roll" className="hero-in flex flex-col items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-white/70 hover:text-white" style={{ animationDelay: "800ms" }}>
          The Art of the Roll
          <ArrowDown size={18} className="motion-safe:animate-bounce" aria-hidden />
        </a>
      </div>

      <style>{`
        @keyframes heroLine { from { transform: translateY(105%); } to { transform: none; } }
        @keyframes heroIn { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
        @keyframes heroPlate { from { transform: scale(.82) rotate(-24deg); opacity: 0; } to { transform: none; opacity: 1; } }
        @keyframes heroRing { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
        .hero-line { animation: heroLine .9s var(--ease-hayai) both; }
        .hero-in { animation: heroIn .8s var(--ease-hayai) both; }
        .hero-plate { animation: heroPlate 1.1s var(--ease-hayai) both; }
        .hero-ring [data-ring] { stroke-dasharray: 1; animation: heroRing 1.2s .15s var(--ease-hayai) both; }
      `}</style>
    </section>
  );
}
