# Iteratielog

Alleen wat daadwerkelijk is gebeurd. Eerdere prompts van het team (vóór deze sessie) zijn hier **niet** verzonnen — vul ze zelf aan.

## Promptiteratie 1 — Masterprompt (30-11-2026)
**Input:** “MASTER PROMPT — HAYAI SUSHI · Immersive web experience, creative development & digital marketing” (23 hoofdstukken) + 6 bijlagen (WK3, WK4, CMS Keuzes, CSM Systemen en USP’s, debriefing, brandbook) + 2 logo’s.
**Kern:** volledige website bouwen, *The Art of the Roll*, strikte bronnauwkeurigheid, SEO/SEA/GEO, aanbevelingsprototype, 17 docs.
**Resultaat:** deze codebase + documentatie.

## Promptiteratie 2 — Masterprompt V2 (30-11-2026)
**Aanleiding (team):** versie 1 voelde “te standaard, te voorspelbaar, te veel als een conventionele restaurantwebsite die door AI is gegenereerd”.
**Input:** “MASTER PROMPT V2 — From standard website to award-worthy digital experience” + 3 referentievideo’s (Nothing Stays Still, wearebrand.io, Envy Apple).
**Wat veranderde:** Git-herstelpunt `v1.0`; nieuwe display-typografie; hero, Art of the Roll (5 scènes × 5 hoofdstukken), manifest, menu-verkenning, acties, merkverhaal, footer en menupagina opnieuw ontworpen; asset-manifest + Gemini-prompts.
**Waarom:** van “goede restaurantwebsite” naar een art-directed productervaring, met behoud van alle geverifieerde data en functies.

| # | Probleem / inzicht (V2) | Beslissing |
|---|---|---|
| V2-1 | Video’s niet te lezen met JXA/AVFoundation (geen ffmpeg) | Frames via een tijdelijke browserpagina (canvas) bekeken; kopieën verwijderd |
| V2-2 | `.outline-text` was onzichtbaar (`color: transparent` maakte ook de lijn transparant) | `-webkit-text-fill-color: transparent` |
| V2-3 | Zwarte bovenrand van de officiële foto’s vormde een ‘gat’ | Masker met zwaartepunt lager + object-position op het bord |
| V2-4 | Product stond te laag: GSAP zette `translate: none` over Tailwinds centreer-translate | Positie- en animatielaag gescheiden |
| V2-5 | Titel botste met labels; ingrediëntenlijst overlapte de gecentreerde titel | Titel lager, ingrediënten in 2 kolommen onderaan, uitfaden bij reassembly |
| V2-6 | Categorienaam “Vegetarische boxen” viel buiten het paneel | Kleinere schaal + afbreken |
| V2-7 | Fotoreeks-route (`assets.sequence`) zou ongetest zijn | Getest met 12 tijdelijke testframes; daarna verwijderd |

## Promptiteratie 3 — door het team in te vullen

## Technische iteraties binnen iteratie 1 (door Claude, met reden)
| # | Probleem / inzicht | Beslissing |
|---|---|---|
| T1 | Node.js ontbrak op de ontwikkelmachine; Python-tools niet beschikbaar | Officiële Node 22 LTS lokaal gebruikt (checksum gecontroleerd); PDF-tekst via macOS PDFKit |
| T2 | Brandbook (40 MB) te groot om als beeld te lezen | Tekst geëxtraheerd → kleuren, type en principes overgenomen; brandbook-rood #E52931 gekozen boven #E52529 uit de prompt |
| T3 | Menu, prijzen en openingstijden zitten in de HTML-broncode van hayaisushi.nl | Parser geschreven die alle 29 menukaarten + contactdata uitleest i.p.v. handmatig overtypen |
| T4 | Ruwe productdata 900 KB — te zwaar voor de browser | Compact formaat (standaardprijs + afwijkingen) → ~10 KB gzip |
| T5 | Productfoto’s hebben een donkere achtergrond, geen transparantie | Art direction omgedraaid naar donkere ‘stage’ met radiaal masker; eerste poging met harde cirkelcrop gaf een lelijke rand → vervangen door zachte fade |
| T6 | Turbopack-devserver kon in de preview-omgeving geen Node-subproces starten | Dev met `--webpack`; production build (Turbopack) werkt wel |
| T7 | Hero bleef ‘weggefaded’ bij herstelde scrollpositie | Oorzaak: dubbele async GSAP-init in StrictMode → annuleringsvlag + `fromTo` |
| T8 | Menu met `useSearchParams` zou zonder JS leeg zijn | Suspense-fallback = volledige server-gerenderde menukaart (SEO/GEO) |
| T9 | Actiedata werd in de browserbundle meegestuurd | Naar server-only module `lib/deals.ts` |
| T10 | Twee vestigingen zonder telefoonnummer op de bron | `check:content` meldt het; UI toont “niet vermeld” i.p.v. lege link |
| T11 | ‘Vegetarisch’ werd eerst afgeleid uit ontbrekende vis-allergenen | Teruggedraaid: alleen als de bron het expliciet noemt (geen aannames over voeding) |
| T13 | SEA-landingspagina’s raakten in een oneindige render-lus (`setMode` uit de winkelmand-context kreeg elke render een nieuwe identiteit) | Stabiele `useCallback`-functies + geen state-update bij gelijke waarde |
| T14 | Vestigingsnaam “Sushi Harderwijk” (bron-titel wijkt af) | Naam genormaliseerd in het sync-script |
| T12 | SEA-kop “Poké bowls vanaf € 14,75” klopte niet (Amsterdam Zuid: € 13,50) | Vervangen door productspecifieke prijzen; tekenlimieten door script afgedwongen |

## Bekende vervolgstappen
- Volledige Engelse versie van alle pagina’s (nu alleen `/en`).
- Lighthouse/PageSpeed en gebruikerstests uitvoeren en rapporteren.
- Hoge-resolutie/vrijstaande productfoto’s (zie `ASSET-LIST.md`).
- Gesprek met Hayai/CODIX over API-toegang tot Deliverix.
