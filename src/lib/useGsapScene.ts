"use client";

import { useEffect, type DependencyList, type RefObject } from "react";

type GSAP = typeof import("gsap").gsap;
type ST = typeof import("gsap/ScrollTrigger").ScrollTrigger;

/**
 * Eén plek voor alle scroll-scènes:
 * - GSAP + ScrollTrigger worden lazy geladen (eigen chunk, blokkeert eerste weergave niet);
 * - annuleringsvlag: geen "wees"-tijdlijnen bij StrictMode/navigatie (bug uit V1);
 * - gsap.context → alles wordt netjes teruggedraaid bij unmount;
 * - standaard niets doen bij prefers-reduced-motion (content staat dan statisch in de HTML).
 */
export function useGsapScene(
  ref: RefObject<HTMLElement | null>,
  build: (gsap: GSAP, ScrollTrigger: ST, el: HTMLElement) => void,
  deps: DependencyList = [],
  { respectReducedMotion = true }: { respectReducedMotion?: boolean } = {},
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (respectReducedMotion && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let ctx: { revert: () => void } | undefined;
    (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => build(gsap, ScrollTrigger, el), el);
      ScrollTrigger.refresh();
    })();
    return () => {
      cancelled = true;
      ctx?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** true op desktop met beweging toegestaan — bepaalt "cinema" vs. "lichte" variant. */
export function cinemaQuery() {
  return "(min-width: 900px) and (prefers-reduced-motion: no-preference)";
}
