# SEO-strategie

SEO zit in de architectuur, niet in de animaties: alle inhoud staat server-gerenderd in de HTML.

## Technische SEO — geïmplementeerd
| Onderdeel | Implementatie |
|---|---|
| Rendering | Alle 240+ pagina’s statisch gegenereerd (`next build`: ○/●) |
| Titles & descriptions | Uniek per pagina via `metadata`/`generateMetadata` (template “%s \| Hayai Sushi”) |
| Headings | Eén H1 per pagina; H2 per sectie/categorie; H3 per item |
| URL’s | Schoon en Nederlands: `/menu/california-roll`, `/vestigingen/utrecht`, `/acties` |
| Canonical | Op elke pagina (`alternates.canonical`) |
| Hreflang | `nl-NL` ↔ `en` tussen `/` en `/en` (+ in sitemap) |
| Sitemap | `/sitemap.xml`: statische pagina’s + 29 vestigingen + 193 producten |
| robots.txt | Prototype: `Disallow: /`. Productie: allow, behalve `/winkelmand` en `/lp/` |
| Noindex prototype | `robots` meta + `X-Robots-Tag: noindex, nofollow` header zolang `NEXT_PUBLIC_ALLOW_INDEXING≠true` |
| Afbeeldingen | `next/image` → AVIF/WebP, responsive `sizes`, lazy buiten de vouw, alt = productnaam + ingrediënten |
| Interne links | Categorie → product → vestiging; footer met alle 29 “Sushi bestellen in …” |
| Open Graph | Site-breed + productfoto per product |
| Statuscodes | `dynamicParams=false` → onbekende product/vestiging-URL geeft echte 404 |

## Structured data (JSON-LD, alleen geverifieerde velden, geen ratings)
| Type | Waar |
|---|---|
| Organization | layout (alle pagina’s) |
| WebSite | home |
| Menu → MenuSection → MenuItem → Offer | `/menu` |
| MenuItem + Offer, BreadcrumbList | `/menu/[id]` |
| Restaurant (LocalBusiness-subtype) met adres, geo, telefoon, openingHoursSpecification, OrderAction; BreadcrumbList | `/vestigingen/[slug]` |
| ItemList | `/vestigingen` |
| FAQPage | `/contact` |

## Local SEO
29 landingspagina’s “Sushi bestellen in {stad} — bezorgen of afhalen” met NAP (naam, adres, telefoon), openingstijden, lokaal menu met vestigingsprijzen, acties en route-link. Alleen echte vestigingsplaatsen.

Voorlopige zoekintenties (geen gevalideerde zoekwoordanalyse): sushi bestellen/bezorgen/afhalen {stad}, pokébowl bestellen, sushi deals, voordelige sushi bestellen, sushi in de buurt.

## Naar productie
1. `NEXT_PUBLIC_ALLOW_INDEXING=true` en `NEXT_PUBLIC_SITE_URL` op het eigen domein.
2. Redirects van oude URL’s (`/bestellen/{stad}` blijft bestelomgeving; `/allergenen`, `/jobs` → `/werken-bij`, `/terms` → `/voorwaarden`).
3. Google Search Console + Bing Webmaster Tools, sitemap indienen.
4. Lighthouse SEO ≥ 95 meten (nog niet gemeten).
