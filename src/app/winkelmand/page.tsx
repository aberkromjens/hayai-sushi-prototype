import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";

export const metadata: Metadata = {
  title: "Winkelmand",
  description: "Je winkelmand bij Hayai Sushi (prototype).",
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return (
    <div className="container-x pb-24 pt-28 lg:pt-32">
      <p className="eyebrow text-knop">Stap 2 van 3 · Controleren</p>
      <h1 className="mt-4 text-[clamp(2.8rem,7vw,5.5rem)]">Je winkelmand.</h1>
      <ol className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-grijs" aria-label="Bestelstappen">
        <li>1. Kies je gerechten</li>
        <li className="text-nori" aria-current="step">2. Kies vestiging &amp; bestelwijze</li>
        <li>3. Afrekenen bij Hayai Sushi</li>
      </ol>
      <div className="mt-10"><CartView /></div>
    </div>
  );
}
