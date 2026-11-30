"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, ShoppingBag, X, MapPin } from "lucide-react";
import { Logo } from "./Logo";
import { useCart } from "./cart/CartProvider";

const NAV = [
  { href: "/menu", label: "Menu" },
  { href: "/vestigingen", label: "Vestigingen" },
  { href: "/acties", label: "Acties" },
  { href: "/over-hayai", label: "Over Hayai" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const { count, hydrated, lastAdded } = useCart();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [bump, setBump] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);

  // Op de homepage start de header transparant over de donkere hero.
  const overDark = pathname === "/" && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!lastAdded) return;
    setBump(true);
    const t = setTimeout(() => setBump(false), 450);
    return () => clearTimeout(t);
  }, [lastAdded]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-300 ${
        overDark ? "on-dark bg-transparent text-white" : "bg-rijst/95 text-nori shadow-[0_1px_0_rgba(35,31,32,0.08)] backdrop-blur-md"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-nori">
        Naar de inhoud
      </a>
      <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-[72px]">
        <Link href="/" className="relative flex h-12 w-[64px] shrink-0 items-center" aria-label="Hayai Sushi — home">
          {overDark ? (
            <span className="block w-[58px] overflow-hidden rounded-sm bg-nori"><Logo variant="dark" priority /></span>
          ) : (
            <span className="block w-[56px]"><Logo variant="light" priority /></span>
          )}
        </Link>

        <nav aria-label="Hoofdmenu" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[0.95rem] font-semibold">
            {NAV.map((n) => {
              const active = pathname === n.href || pathname.startsWith(n.href + "/");
              return (
                <li key={n.href}>
                  <Link href={n.href} aria-current={active ? "page" : undefined} className={`link-underline py-1 ${active ? "bg-[length:100%_2px]" : ""}`}>
                    {n.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1 text-sm font-semibold sm:flex" aria-label="Taal">
            <span aria-current="true" className="rounded-full px-2 py-1 font-extrabold">NL</span>
            <Link href="/en" hrefLang="en" className="rounded-full px-2 py-1 opacity-70 hover:opacity-100">EN</Link>
          </span>
          <Link
            href="/winkelmand"
            className={`relative flex h-11 w-11 items-center justify-center rounded-full transition-transform ${bump ? "scale-125" : ""} ${overDark ? "hover:bg-white/10" : "hover:bg-nori/5"}`}
            aria-label={`Winkelmand${hydrated && count ? `, ${count} ${count === 1 ? "item" : "items"}` : ""}`}
          >
            <ShoppingBag size={22} strokeWidth={2} aria-hidden />
            {hydrated && count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-knop px-1 text-[0.7rem] font-extrabold text-white">
                {count}
              </span>
            )}
          </Link>
          <Link href="/vestigingen" className="btn btn-primary btn-sm hidden sm:inline-flex">
            <MapPin size={16} aria-hidden /> Bestel nu
          </Link>
          <button
            ref={menuBtn}
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
            <span className="sr-only">{open ? "Sluit menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-rijst text-nori lg:hidden">
          <nav aria-label="Mobiel menu" className="container-x py-8">
            <ul className="space-y-1">
              {NAV.map((n, i) => (
                <li key={n.href} style={{ animation: `fadeUp .45s ${i * 50}ms both var(--ease-hayai)` }}>
                  <Link href={n.href} className="block py-3 text-4xl font-black tracking-tight">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="hairline mt-8 pt-6 text-base">
              <ul className="grid grid-cols-2 gap-y-3 font-semibold">
                <li><Link href="/allergenen">Allergenen</Link></li>
                <li><Link href="/catering">Catering</Link></li>
                <li><Link href="/werken-bij">Werken bij Hayai</Link></li>
                <li><Link href="/franchise">Franchise</Link></li>
                <li><Link href="/en" hrefLang="en">English</Link></li>
              </ul>
            </div>
            <Link href="/vestigingen" className="btn btn-primary mt-8 w-full">
              <MapPin size={18} aria-hidden /> Kies je vestiging en bestel
            </Link>
          </nav>
          <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}`}</style>
        </div>
      )}
    </header>
  );
}
