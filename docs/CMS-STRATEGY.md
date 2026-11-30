# CMS-strategie (WK3 — Mark)

Eerst de begrippen uit elkaar: **GitHub** = versiebeheer van code. **Vercel** = hosting en deployment. **Deliverix** = huidig bestelplatform van Hayai met CMS-functies (menu, prijzen, acties, accounts). Geen van de eerste twee is een CMS.

## Bestaande infrastructuur (uit ons onderzoek — status: te bevestigen bij opdrachtgever)
| Systeem | Rol | Koppeling vanuit prototype |
|---|---|---|
| Deliverix (CODIX) | Bestelplatform + menu-CMS, website, app | Alleen doorverwijzing naar `/bestellen/{vestiging}`; API-toegang onbekend, toestemming nodig |
| Mollie | Online betalen | Geen — betalen blijft in Deliverix |
| Amazon SES | Orderbevestigingen, nieuwsbrief | Geen |
| OneSignal | Pushberichten (app) | Geen |
| CashDesk | Kassasysteem (genoemd in ons CMS-onderzoek) | Onbevestigd; niet gekoppeld |

## Requirements (12)
| # | Requirement | Gewicht |
|---|---|---|
| R1 | Bestaande bestel-/betaalstroom (Deliverix + Mollie) blijft intact | Must |
| R2 | Menu, prijzen en beschikbaarheid per vestiging (29×) beheren | Must |
| R3 | Medewerkers kunnen zonder code teksten, foto’s, acties en openingstijden aanpassen | Must |
| R4 | Ondersteunt custom scroll-/GSAP-ervaring zonder concessies | Must |
| R5 | Statisch/server-gerenderd → snel, SEO- en GEO-vriendelijk | Must |
| R6 | Werkt met onze workflow: Claude + GitHub + Vercel | Must |
| R7 | NL/EN-content | Should |
| R8 | Rollen/rechten per vestiging (franchisenemer ziet alleen eigen vestiging) | Should |
| R9 | Acties met start- en einddatum | Should |
| R10 | Allergeneninformatie gestructureerd (filterbaar) | Must |
| R11 | Lage kosten / betaalbaar voor franchiseketen | Should |
| R12 | Ruimte voor aanbevelingssysteem (productkenmerken als data) | Could |

## Vergelijking (scores 0–2; bron: ons CMS-onderzoek + platformkennis)
| Req. | WordPress | Shopify | Wix | Webflow | Squarespace | **Headless CMS + Next.js** |
|---|---|---|---|---|---|---|
| R1 Deliverix behouden | 1 (plugin/redirect) | 0 (eigen checkout dubbel) | 1 | 1 | 1 | **2** (redirect/API, geen dubbele checkout) |
| R2 Menu per vestiging | 1 | 1 | 1 | 1 | 0 | **2** (gestructureerde modellen) |
| R3 Beheer zonder code | 2 | 2 | 2 | 1 | 2 | 2 (visuele editor) |
| R4 Custom motion | 1 | 0 | 0 | 1 | 0 | **2** |
| R5 Snel/SEO | 1 | 1 | 1 | 1 | 1 | **2** (statisch) |
| R6 Claude/GitHub/Vercel | 0 | 0 | 0 | 0 | 0 | **2** |
| R7 NL/EN | 1 | 1 | 1 | 1 | 1 | 2 |
| R8 Rollen per vestiging | 1 | 0 | 0 | 0 | 0 | 2 |
| R9 Acties met datum | 2 | 2 | 1 | 1 | 1 | 2 |
| R10 Allergenen gestructureerd | 1 | 1 | 0 | 1 | 0 | 2 |
| R11 Kosten | 2 | 1 | 1 | 1 | 1 | 1 (gratis tiers, groei kost geld) |
| R12 Aanbevelingen | 1 | 1 | 0 | 0 | 0 | 2 |
| **Totaal** | 14 | 10 | 8 | 9 | 7 | **23** |

Ons eerdere onderzoek (CMS Keuzes.pdf) adviseerde WordPress en Wix verder te onderzoeken, *mits de Deliverix-bestelstroom behouden blijft*. Met de vibe-coded Next.js-site als uitgangspunt scoren die op R4 en R6 laag: een gegenereerde Next.js-site is niet in Wix te importeren en in WordPress alleen als (headless) frontend.

## Advies
1. **Bron van waarheid voor menu/prijzen blijft Deliverix.** Op korte termijn via `npm run content:sync` (publieke pagina’s); op lange termijn via een geautoriseerde Deliverix/CODIX-API of export — **toestemming en documentatie nodig**.
2. **Headless CMS** (bijv. Sanity, Storyblok of Payload) voor redactionele content: acties, FAQ, merkverhaal, campagneboxen, foto’s, vestigingsteksten. Het prototype is hierop voorbereid: alle content loopt via `src/lib/content.ts`, `promotions.ts`, `faq.ts`, `campaigns.ts` — vervang die functies door CMS-queries, componenten blijven gelijk.
3. **Hosting:** Vercel (preview per pull request), code in GitHub.
4. **Alternatief als headless te zwaar is:** WordPress als headless CMS (WPGraphQL) achter dezelfde Next.js-frontend.

## Aanbevelingssysteem in dit CMS
Kan: productkenmerken (categorie, ingrediënten, allergenen, prijs) zijn gestructureerde data; het content-based model draait in de frontend (`src/lib/recommend.ts`). Collaborative filtering vereist bestel­data uit Deliverix → pas na toestemming en AVG-afweging.

## Plugins, libraries, skills (WK3)
Libraries: GSAP + ScrollTrigger, lucide-react, Tailwind. Overwogen en niet gebruikt: React Bits, Three.js/R3F (geen meerwaarde zonder echte 3D-assets). Skills: Claude Code met Vercel-plugin voor deployment.
