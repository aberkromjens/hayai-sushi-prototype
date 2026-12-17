# Hayai Sushi — website-prototype “The Art of the Roll”

Schoolprototype voor **Smart Media Production (HvA), blok 2 Vibe Coding**. Een vernieuwde, scrollgestuurde website voor Hayai Sushi met het echte menu, alle 29 vestigingen, acties, een winkelmand-prototype, SEA-landingspagina’s en een content-based aanbevelingssysteem.

> **Geen officiële website van Hayai Sushi.** Bestellen en betalen gebeurt altijd in de officiële bestelomgeving (hayaisushi.nl / Deliverix). De demo staat standaard op `noindex`.

**Design like a creative agency. Build like a senior developer. Never be creative with the facts.**

---

## Versies
- **V2 (huidig)** — art-directed redesign: gelaagde hero, vijf roll-hoofdstukken met exploded view, horizontale menu-verkenning, campagne-acties, editorial menu. Zie `docs/MOTION-DESIGN.md`.
- **V1** — herstelpunt: `git checkout v1.0`.

## Wat zit erin

| Onderdeel | Route |
|---|---|
| Homepage: cinematic hero, *The Art of the Roll* (GSAP ScrollTrigger), menu, acties, vestigingszoeker, merk, app | `/` |
| Menu: zoeken, categorieën, allergenenfilter, voorkeuren, prijzen per vestiging | `/menu` |
| Productpagina (193×) met ingrediënten, allergenen, prijs per vestiging, aanbevelingen | `/menu/[id]` |
| Vestigingen + 29 lokale landingspagina’s (openingstijden, contact, lokaal menu, JSON-LD) | `/vestigingen`, `/vestigingen/[slug]` |
| Acties (met einddatum, verdwijnt automatisch) | `/acties` |
| Winkelmand-prototype → doorverwijzing naar officiële bestelomgeving | `/winkelmand` |
| SEA-landingspagina’s (lichte variant, CTA boven de vouw) | `/lp/sushi-bezorgen`, `/lp/sushi-afhalen`, `/lp/pokebowl-bestellen`, `/lp/sushi-deals` |
| Over Hayai, Contact & FAQ, Allergenen, Catering, Franchise, Werken bij, Privacy, Cookies, Voorwaarden | `/over-hayai` … |
| Engelse landingspagina | `/en` |
| robots.txt, sitemap.xml | `/robots.txt`, `/sitemap.xml` |

## Stack

Next.js 16 (App Router, statisch gegenereerd) · React 19 · TypeScript · Tailwind CSS 4 · GSAP 3 + ScrollTrigger (lazy geladen) · lucide-react. Geen Three.js: de echte productfoto’s + GSAP geven een betere, eerlijkere productervaring dan een nagemaakt 3D-model (zie `docs/MOTION-DESIGN.md`).

## Installeren en draaien

Vereist: Node.js ≥ 20.9.

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000. (Lokaal in deze ontwikkelomgeving draaide `next dev` met Turbopack niet; `npx next dev --webpack` werkt altijd.)

```bash
npm run build
```

```bash
npm run start
```

## Content bijwerken

Alle menu-, prijs-, allergenen- en vestigingsdata komt uit `src/content/*.json`, gegenereerd vanaf hayaisushi.nl:

```bash
npm run content:sync
```

```bash
npm run check:content
```

`content:sync` haalt de publieke pagina’s opnieuw op; `check:content` controleert of alle verwijzingen kloppen en meldt ontbrekende brondata. Handmatig beheerde content (acties met einddatum, FAQ, SEA-campagnes) staat in `src/lib/promotions.ts`, `src/lib/faq.ts` en `src/lib/campaigns.ts`.

## Omgevingsvariabelen

Zie `.env.example`. Belangrijk: `NEXT_PUBLIC_ALLOW_INDEXING` blijft `false` tot Hayai Sushi een productiepublicatie autoriseert.

## Deployen

Zie [`docs/DEPLOYMENT-GUIDE.md`](docs/DEPLOYMENT-GUIDE.md) (GitHub → Vercel).

## Mappen

```
src/app/            pagina's (App Router)
src/components/     UI-componenten (home/, cart/)
src/lib/            contentlaag, aanbevelingen, openingstijden, analytics, acties
src/content/        gegenereerde data van hayaisushi.nl (bron + controledatum)
scripts/            content-sync en content-check
public/brand/       aangeleverde logo's (alleen witruimte bijgesneden)
docs/               projectdocumentatie voor het portfolio
```

## Documentatie

[Brand direction](docs/BRAND-DIRECTION.md) · [Website-audit](docs/WEBSITE-AUDIT.md) · [Contentbronnen](docs/CONTENT-SOURCES.md) · [Design system](docs/DESIGN-SYSTEM.md) · [Motion design](docs/MOTION-DESIGN.md) · [UX Honeycomb](docs/UX-HONEYCOMB.md) · [CMS-strategie](docs/CMS-STRATEGY.md) · [SEO](docs/SEO-STRATEGY.md) · [SEA](docs/SEA-STRATEGY.md) · [GEO](docs/GEO-STRATEGY.md) · [Aanbevelingssysteem](docs/RECOMMENDATION-SYSTEM.md) · [Privacy & ethiek](docs/PRIVACY-AND-ETHICS.md) · [Assetlijst](docs/ASSET-LIST.md) · [Testplan](docs/TEST-PLAN.md) · [AI-disclaimer](docs/AI-DISCLAIMER.md) · [Iteratielog](docs/ITERATION-LOG.md) · [Deployment](docs/DEPLOYMENT-GUIDE.md)
