# SEA-strategie (WK4 — Freek)

SEA + SEO = SEM. SEA zet Hayai bovenaan **op het moment dat iemand zoekt**; de advertentie bepaalt de landingspagina. Er zijn **geen echte campagnes gestart en geen budget uitgegeven**.

## 1. Zoekwoordenonderzoek

> Zoekvolume, CPC en concurrentie zijn **nog te onderzoeken** in zoekwoord.nl of Google Keyword Planner. De les waarschuwt: “zonder echte data gokt AI” — we vullen daarom geen cijfers in.

| # | Zoekwoord | Zoekintentie | Landingspagina | Zoekvolume | CPC | Concurrentie |
|---|---|---|---|---|---|---|
| 1 | sushi bestellen {stad} (bijv. den haag) | Transactioneel, lokaal | `/vestigingen/{stad}` | nog te onderzoeken | nog te onderzoeken | nog te onderzoeken |
| 2 | sushi bezorgen {stad} | Transactioneel, lokaal | `/vestigingen/{stad}` | nog te onderzoeken | nog te onderzoeken | nog te onderzoeken |
| 3 | sushi bezorgen | Transactioneel | `/lp/sushi-bezorgen` | nog te onderzoeken | nog te onderzoeken | nog te onderzoeken |
| 4 | sushi afhalen | Transactioneel | `/lp/sushi-afhalen` | nog te onderzoeken | nog te onderzoeken | nog te onderzoeken |
| 5 | sushi afhalen in de buurt | Transactioneel, lokaal | `/lp/sushi-afhalen` → vestigingszoeker | nog te onderzoeken | nog te onderzoeken | nog te onderzoeken |
| 6 | pokebowl bestellen | Transactioneel | `/lp/pokebowl-bestellen` | nog te onderzoeken | nog te onderzoeken | nog te onderzoeken |
| 7 | poke bowl bezorgen | Transactioneel | `/lp/pokebowl-bestellen` | nog te onderzoeken | nog te onderzoeken | nog te onderzoeken |
| 8 | sushi deals | Commercieel | `/lp/sushi-deals` | nog te onderzoeken | nog te onderzoeken | nog te onderzoeken |
| 9 | sushi box bestellen | Transactioneel | `/menu?categorie=sushi-boxen` | nog te onderzoeken | nog te onderzoeken | nog te onderzoeken |
| 10 | hayai sushi | Navigationeel (merk) | `/` of `/vestigingen` | nog te onderzoeken | nog te onderzoeken | nog te onderzoeken |
| 11 | sushi restaurant in de buurt | Lokaal, gemengd (ook dine-in) | `/vestigingen` | nog te onderzoeken | nog te onderzoeken | nog te onderzoeken |
| 12 | voordelige sushi bestellen | Commercieel | `/acties` | nog te onderzoeken | nog te onderzoeken | nog te onderzoeken |

Steden: alleen de 29 echte vestigingsplaatsen (zie `locations.json`).
Prioriteit: commerciële en lokale intentie (1–9) boven volume. Let op #11: Hayai is bezorg-/afhaalconcept; “restaurant” kan dine-in-zoekers trekken → apart testen.

### Uitsluitingszoekwoorden

| Uitsluiting | Waarom |
|---|---|
| recept | Wil zelf maken, geen klant |
| zelf maken | idem |
| workshop | Zoekt een cursus/uitje |
| cursus / opleiding | Zoekt opleiding tot sushichef |
| kleurplaat | Wil kleuren |
| vacature | Zoekt werk (eigen campagne `/werken-bij` mogelijk) |
| rijst kopen / nori kopen | Zoekt ingrediënten |
| all you can eat | Zoekt dine-in-concept (Hayai is bezorgen/afhalen) |

Concurrentnamen (bijv. ‘Mr. Sushi’, ‘SushiPoint’ uit de debriefing): bieden mag, **nooit** doen alsof je dat merk bent (vuistregel uit de les). Niet in de eerste campagne opgenomen.

## 2. Campagneconcept

Vijf advertentiegroepen, elk met eigen landingspagina. Triggers volgens de les: minstens één kop **nieuwsgierigheid** (bijv. “Welke roll past bij jou?”, “Wat zit er in de Tasty Four?”) en één **voordeel** (bijv. “Maki mix 24 st. voor € 8,95”, “Supreme box nu € 39,95”).

Alleen geverifieerde producten en prijzen (menukaart 30-11-2026). Bewust **niet** gebruikt: “de voordeligste sushi” (superlatief zonder onderbouwing is een risico onder het Google Ads-beleid), “gratis rolls” (actie eindigt 30-11-2026), bezorgtijden (onbekend). Boxactieprijzen kunnen dagelijks wijzigen — vóór livegang opnieuw controleren.

Tekens geteld door script (`limits: kop 30, tekst 90, pad 15` — alles binnen de limiet).

### 1. Lokaal — Sushi bestellen Den Haag (sjabloon per vestiging)

Landingspagina: `/vestigingen/denhaag` · Display-pad: `/sushi/den-haag` (5 + 8 tekens)

Zoekwoorden (frase/exact): `sushi bestellen den haag`, `sushi bezorgen den haag`, `sushi afhalen den haag`, `hayai sushi den haag`

| # | Kop (max. 30) | Tekens |
|---|---|---|
| 1 | Sushi bestellen in Den Haag | 27 |
| 2 | Hayai Sushi Den Haag | 20 |
| 3 | Bezorgen of afhalen | 19 |
| 4 | Bestel aan de Denneweg | 22 |
| 5 | California roll € 10,95 | 23 |
| 6 | Maki mix 24 st. voor € 8,95 | 27 |
| 7 | Elke dag verse vis | 18 |
| 8 | Bekijk het menu met prijzen | 27 |
| 9 | Welke roll past bij jou? | 24 |
| 10 | Allergenen per gerecht | 22 |

| # | Tekst (max. 90) | Tekens |
|---|---|---|
| 1 | Sushi, poké bowls en sushiboxen uit Den Haag. Kies bezorgen of afhalen en bestel direct. | 88 |
| 2 | California roll (8 st.) € 10,95. Maki mix (24 st.) € 8,95. Bekijk het hele menu. | 80 |
| 3 | Elke dag verse vis, elke dag verse groenten. Bestel online bij Hayai Den Haag. | 78 |
| 4 | Twijfel je? Ontdek rolls met dezelfde smaken en zie direct de allergenen per gerecht. | 85 |

### 2. Sushi bezorgen

Landingspagina: `/lp/sushi-bezorgen` · Display-pad: `/sushi/bezorgen` (5 + 8 tekens)

Zoekwoorden (frase/exact): `sushi bezorgen`, `sushi laten bezorgen`, `sushi thuisbezorgd`, `sushi bezorgen in de buurt`, `sushi box bezorgen`

| # | Kop (max. 30) | Tekens |
|---|---|---|
| 1 | Sushi laten bezorgen | 20 |
| 2 | Verse sushi, bezorgd bij jou | 28 |
| 3 | 29 vestigingen in Nederland | 27 |
| 4 | Sushi for one € 13,50 | 21 |
| 5 | Maki mix 24 st. voor € 8,95 | 27 |
| 6 | Kies je vestiging | 17 |
| 7 | Bekijk het menu met prijzen | 27 |
| 8 | Wat zit er in de Supreme box? | 29 |
| 9 | Ook poké bowls en boxen | 23 |
| 10 | Bestellen in een paar klikken | 29 |

| # | Tekst (max. 90) | Tekens |
|---|---|---|
| 1 | Sushi, poké bowls en sushiboxen bezorgd vanuit 29 vestigingen. Kies je vestiging. | 81 |
| 2 | Maki mix (24 st.) € 8,95 · Sushi for one (12 st.) € 13,50. Prijzen per vestiging. | 81 |
| 3 | Elke dag verse vis, elke dag verse groenten. Bekijk het menu en bestel direct online. | 85 |
| 4 | Bekijk eerst het hele menu, kies daarna je vestiging. Met allergenen per gerecht. | 81 |

### 3. Sushi afhalen

Landingspagina: `/lp/sushi-afhalen` · Display-pad: `/sushi/afhalen` (5 + 7 tekens)

Zoekwoorden (frase/exact): `sushi afhalen`, `sushi afhalen in de buurt`, `sushi take away`, `sushi meenemen`

| # | Kop (max. 30) | Tekens |
|---|---|---|
| 1 | Sushi afhalen | 13 |
| 2 | Bestel vooruit, haal zelf op | 28 |
| 3 | Afhalen bij 29 vestigingen | 26 |
| 4 | Maki mix 24 st. voor € 8,95 | 27 |
| 5 | Flamed for one € 17,95 | 22 |
| 6 | Bekijk de openingstijden | 24 |
| 7 | Kies je vestiging | 17 |
| 8 | Welke roll past bij jou? | 24 |
| 9 | California roll € 10,95 | 23 |
| 10 | Bekijk het menu met prijzen | 27 |

| # | Tekst (max. 90) | Tekens |
|---|---|---|
| 1 | Bestel online en haal je sushi op bij een van de 29 Hayai Sushi-vestigingen. | 76 |
| 2 | Afhaaltijden per vestiging direct zichtbaar. Maki mix (24 st.) al voor € 8,95. | 78 |
| 3 | Van nigiri en uramaki tot poké bowls. Bekijk het menu, kies je vestiging, haal op. | 82 |
| 4 | Benieuwd welke rolls bij je smaak passen? Bekijk vergelijkbare gerechten per roll. | 82 |

### 4. Sushi deals

Landingspagina: `/lp/sushi-deals` · Display-pad: `/sushi/deals` (5 + 5 tekens)

Zoekwoorden (frase/exact): `sushi deals`, `sushi aanbieding`, `sushi actie`, `sushi box aanbieding`

| # | Kop (max. 30) | Tekens |
|---|---|---|
| 1 | Sushi deals bij Hayai | 21 |
| 2 | Supreme box nu € 39,95 | 22 |
| 3 | Crispy box nu € 29,00 | 21 |
| 4 | Ebi Sensation box € 54,95 | 25 |
| 5 | Wat zit er in de Tasty Four? | 28 |
| 6 | Deals zonder kleine letters | 27 |
| 7 | Bekijk alle acties | 18 |
| 8 | Acties per vestiging | 20 |
| 9 | Studenten surprise box | 22 |
| 10 | 64 stuks sushi in één box | 25 |

| # | Tekst (max. 90) | Tekens |
|---|---|---|
| 1 | Supreme box: 32 stuks met Ebi tempura, Yakitori, Hayai en Tuna salad roll. € 39,95. | 83 |
| 2 | Bekijk de actuele boxacties per vestiging, met de originele actievoorwaarden. | 77 |
| 3 | Crispy box (20 st.) € 29,00. Studenten surprise box (64 st.) € 47,50. | 69 |
| 4 | Benieuwd wat er in de Tasty Four zit? Vier favoriete rolls in één box. | 70 |

### 5. Pokébowls

Landingspagina: `/lp/pokebowl-bestellen` · Display-pad: `/poke/bowls` (4 + 5 tekens)

Zoekwoorden (frase/exact): `pokebowl bestellen`, `poke bowl bezorgen`, `poke bowl afhalen`, `poke bowl in de buurt`

| # | Kop (max. 30) | Tekens |
|---|---|---|
| 1 | Poké bowl bestellen | 19 |
| 2 | Poké bowl met zalm of tonijn | 28 |
| 3 | Poké grilled salmon € 14,95 | 27 |
| 4 | Poké veggie € 14,75 | 19 |
| 5 | Bezorgen of afhalen | 19 |
| 6 | Kies je vestiging | 17 |
| 7 | Welke poké past bij jou? | 24 |
| 8 | Ook vegetarisch | 15 |
| 9 | Bekijk alle poké bowls | 22 |
| 10 | Met spicy of wasabi mayo | 24 |

| # | Tekst (max. 90) | Tekens |
|---|---|---|
| 1 | Poké bowl met sushirijst, avocado en komkommer. Kies zalm, tonijn, kip, garnaal of veggie. | 90 |
| 2 | Poké grilled salmon € 14,95 · Poké veggie € 14,75. Bezorgen of afhalen. | 71 |
| 3 | Van teriyaki chicken tot spicy tuna: bekijk alle poké bowls met prijzen per vestiging. | 86 |
| 4 | Twijfel je tussen spicy tuna en zalm wasabi? Vergelijk alle poké bowls in één overzicht. | 88 |

## 3. CREATE-prompt (zoals gebruikt als basis)

```
C  Je bent een Google Ads-specialist voor lokale Nederlandse bedrijven.
R  Schrijf advertentieteksten voor Hayai Sushi (sushi bezorgen en afhalen, 29 vestigingen),
   gericht op studenten, young professionals en gezinnen. Zoekwoorden: [zie tabel].
E  Een goede kop is bijvoorbeeld ‘Sushi bestellen in Den Haag’: zoekwoord en plaats erin, kort.
A  Gebruik alleen deze feiten: [prijzen en producten uit products.json, 29 vestigingen,
   bezorgen/afhalen, allergenen per gerecht]. Verzin geen kortingen, cijfers, reviews of zoekvolumes.
T  Een tabel met 10 koppen (max. 30 tekens), 4 teksten (max. 90 tekens) en 5 uitsluitingszoekwoorden.
   Zet het aantal tekens erachter.
E  Herschrijf wat te lang is. Noem aan het eind wat je nog mist.
```
**Nog missend:** zoekvolumes/CPC, bezorgkosten en minimum per vestiging, budget, en of Hayai al adverteert (check adstransparency.google.com).

## 4. Landingspagina’s — 5 eisen uit de les

| Eis | `/lp/*` | `/vestigingen/{stad}` |
|---|---|---|
| 1 Kop herhaalt belofte | “Verse sushi, bezorgd bij jou thuis.” / “Poké bowl bestellen.” | “Sushi bestellen in {stad}.” |
| 2 In één zin wat ze doen | Ja, direct onder de kop | Ja |
| 3 Aanbod met prijs | Hoofdproduct + prijs boven de vouw, 4 producten met prijs eronder | Volledig lokaal menu met vestigingsprijzen |
| 4 Eén knop zonder scrollen | Vestiging kiezen + “Bestel nu” boven de vouw | “Bestel bij Hayai {stad}” boven de vouw |
| 5 Snel op mobiel | Statisch, geen GSAP, geen hero-animatie, foto alleen ≥ lg | Statisch, geen GSAP |

Een bezoeker uit Google Ads hoeft dus nooit de cinematic homepage door. LP’s staan op `noindex` (geen dubbele content met menu/vestigingen).

## 5. SEA-quickscan oud vs. nieuw

| Criterium | Oude site (hayaisushi.nl) | Nieuwe site (prototype) | Status |
|---|---|---|---|
| Vijfsecondenregel (zie je wat ze doen, aanbod, knop?) | nog te testen | nog te testen | **niet uitgevoerd** |
| Mobiele gebruiksvriendelijkheid | nog te testen | 375px gecontroleerd in browser: geen horizontale overflow, CTA boven de vouw | deels |
| PageSpeed Insights (mobiel) | nog te meten | nog te meten (kan pas na deploy op publieke URL) | **niet uitgevoerd** |
| Advertentierelevantie | n.v.t. (onbekend of Hayai adverteert) | koppen bevatten zoekwoord + plaats | conceptueel |
| Zichtbaarheid CTA | Bezorgen/Afhalen bovenaan | CTA boven de vouw op home, LP’s en vestigingspagina’s | gecontroleerd in browser |
| Advertentiebelofte = landingspagina | n.v.t. | ja, per advertentiegroep (zie §4) | conceptueel |

Rapporteer in het UX-rapport alleen de daadwerkelijk uitgevoerde metingen.
