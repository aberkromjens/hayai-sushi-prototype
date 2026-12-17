# Testplan

## Uitgevoerd tijdens de bouw (30-11-2026, door Claude in de ontwikkelomgeving)
| Test | Resultaat |
|---|---|
| `tsc --noEmit` (TypeScript) | ✅ geen fouten |
| `next build` (production) | ✅ alle routes statisch gegenereerd (193 producten, 29 vestigingen, 4 LP’s) |
| `npm run check:content` | ✅ geen kapotte productverwijzingen; meldt 2 ontbrekende telefoonnummers en 57 producten zonder allergeneninfo |
| Homepage desktop 1440×900: hero, Art of the Roll (5 rolls, pin, terugscrollen) | ✅ visueel gecontroleerd |
| Homepage mobiel 375×812: hero met CTA boven de vouw, lijstvariant Art of the Roll | ✅; geen horizontale overflow (scrollWidth = viewport) |
| Productpagina Hayai roll + aanbevelingen | ✅ 4 relevante suggesties met redenen |
| Winkelmand: 2× toevoegen, vestiging Nijmegen kiezen | ✅ waarschuwing “niet op de menukaart van Nijmegen”, subtotaal correct uitgesloten, gratis-rolls-indicatie |
| Menu: categorieën, zoekbalk, server-gerenderde fallback | ✅ |
| CLS na herladen (production build) | ✅ 0 layout shifts gemeten |
| Alle hoofdroutes via fetch: statuscode, één H1, noindex | ✅ 12 routes 200, onbekende URL 404 |
| Bugs gevonden en opgelost | Hero bleef in eindstand bij herstelde scrollpositie; render-lus op SEA-LP’s; vestigingsnaam Harderwijk |

## Uitgevoerd na het V2-redesign (30-11-2026)
| Test | Resultaat |
|---|---|
| Desktop 1440×900: hero (gelaagde typografie), manifest, 5 hoofdstukken (reveal, rotatie, exploded view, reassembly, kleurtransitie), menu-verkenning, acties, merkverhaal, footer | ✅ beoordeeld via screenshots; 5 fouten gevonden en opgelost (ITERATION-LOG V2-2 t/m V2-6) |
| Mobiel 375×812: hero met CTA boven de vouw, lichte hoofdstukvariant | ✅; geen horizontale overflow (scrollWidth 375) |
| Desktop: horizontale overflow | ✅ geen (scrollWidth 1440) |
| Menupagina V2 (editorial kaarten, categoriekoppen) | ✅ visueel |
| Fotoreeks-route met 12 testframes | ✅ canvas tekent frames in scène 02 |
| Reduced motion V2 | ⚠️ niet in de browser getest; code slaat alle GSAP-scènes over en schakelt CSS-animaties uit |

## Nog niet uitgevoerd (team)
| Test | Hoe |
|---|---|
| Lighthouse / PageSpeed Insights (mobiel + desktop) | Na deploy op publieke URL via pagespeed.web.dev. Streef: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95 (bij indexeerbare configuratie), LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1. In deze omgeving was het browservenster verborgen, dus timingcijfers zijn niet betrouwbaar gemeten. |
| Accessibility-audit | axe DevTools, toetsenbord-only, VoiceOver/TalkBack, zoom 200% |
| Echte mobiele apparaten | iPhone Safari + Android Chrome (pin-gedrag, adresbalk) |
| Reduced motion | macOS/iOS “Verminder beweging” aan → lijstweergave, geen pin |
| Externe links | Alle 29 bestel-URL’s, app-stores, socials (handmatig of met linkchecker) |
| Analytics-events | Na GTM-koppeling in preview-modus |
| Cardsorting & tree test | Optimal Workshop / papier, 5+ deelnemers |

## Usabilitytestscenario’s (voor echte gebruikers, 5+ deelnemers)
1. **Snel bestellen** — “Je wilt vanavond sushi laten bezorgen in Utrecht. Ga zo snel mogelijk naar het punt waar je kunt afrekenen.” *Meet:* tijd, aantal kliks, of de vestiging goed gekozen is.
2. **Allergie** — “Je vriend is allergisch voor schaaldieren. Zoek een roll die je samen kunt delen.” *Meet:* vindt de deelnemer het filter, begrijpt hij ‘onbekend’?
3. **Budget** — “Stel voor twee personen een bestelling samen van maximaal € 30 bij Hayai Den Haag.” *Meet:* gebruik van vestigingsprijzen en subtotaal.
4. **Informatie** — “Tot hoe laat kun je vandaag afhalen bij Hayai Rotterdam Zuid?” *Meet:* findability vestigingspagina.
5. **Actie** — “Kom je met jouw bestelling in aanmerking voor een actie? Wat zijn de voorwaarden?” *Meet:* begrip van voorwaarden en einddatum.
6. **Scrollervaring** — “Scroll door de homepage en vertel wat je opvalt. Welke roll zou je bestellen?” *Meet:* desirability, of de skip-link opvalt, eventuele frustratie.

Na elke sessie: SUS-vragenlijst + 3 open vragen. Resultaten pas rapporteren ná uitvoering.
