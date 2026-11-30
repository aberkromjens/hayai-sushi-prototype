# Contentbronnen

**Regel:** *be creative with the design, never with the facts.* Alle bedrijfsinformatie komt van hayaisushi.nl of uit door het team aangeleverde documenten. Controledatum van alle hieronder genoemde bronnen: **30 november 2026**.

## Centrale contentbestanden

| Bestand | Inhoud | Bron | Hoe vastgelegd |
|---|---|---|---|
| `src/content/locations.json` | 29 vestigingen: naam, adres, postcode, telefoon, e-mail, KvK, coördinaten, openingstijden bezorgen/afhalen | https://www.hayaisushi.nl/contact (JS-array in broncode) + `/bestellen/{vestiging}` | `scripts/sync-content.mjs`, veld `source.checkedAt` per vestiging |
| `src/content/products.json` | 196 unieke producten (193 gerechten/dranken + 3 ‘tegen verspilling’-opties): naam, categorie, beschrijving/ingrediënten, aantal stuks, foto-URL, allergenen, prijs per vestiging, beschikbaarheid | https://www.hayaisushi.nl/bestellen/{vestiging} — alle 29 menukaarten | idem, bestandsveld `checkedAt` + `source` |
| `src/content/location-deals.json` | Blok ‘Acties’ per vestiging (bijv. “Supremebox Actie — Nu voor maar €39,95 ipv €47,95”) | idem | idem |
| `src/lib/promotions.ts` | Actie ‘Tot 3 gratis rolls’ incl. letterlijke voorwaarden en einddatum 30-11-2026; campagneboxen ‘The Tasty Four’ en ‘Dit wil je proeven’ | https://gratis.hayaisushi.nl en homepage-slider | handmatig, veld `source` + `checkedAt` |
| `src/lib/faq.ts` | FAQ, elk antwoord met bron-URL | diverse pagina’s hayaisushi.nl | handmatig |
| `src/lib/site.ts` | App Store-/Google Play-links, Instagram, Facebook, info@ en jobs@ | footer/homepage, /franchise, /jobs | handmatig |
| Infopagina’s | Franchise (facts, 8 stappen), werken bij (vacatures), catering (vanaf €150, 365 dagen), privacy/cookies/voorwaarden (samenvatting) | /franchise, /jobs, /catering, /privacy, /cookies, /terms | handmatig, bron onderaan elke pagina |

Productfoto’s worden niet gekopieerd maar geladen vanaf de officiële CDN (`app-assets.nl/chains/4/products/…`) en door Next.js geoptimaliseerd.

## Ontbrekende of niet-toegankelijke gegevens (niet ingevuld)

| Gegeven | Status | Hoe de site ermee omgaat |
|---|---|---|
| Bezorggebieden per vestiging | Niet publiek; wordt per adres berekend in de Deliverix-bestelomgeving | Tekst “bezorggebied wordt gecontroleerd in de officiële bestelomgeving” |
| Minimale bestelbedragen en bezorgkosten | Niet in de publieke HTML (alleen JSON-LD met `price: 0.00`, niet betrouwbaar) | “berekend bij bestellen” |
| Bezorgtijden | Niet vermeld | Niet getoond |
| Telefoonnummer Harderwijk en Tilburg | Leeg in de broncode van /contact | “Telefoonnummer niet vermeld op hayaisushi.nl” |
| Allergenen van 57 producten (o.a. dranken, sauzen, Chicken Lovers Box, Double Trouble Ebi Roll, Spicy Chicken Roll, Karaage, Ebi Katsu, Chicken Tenders, Edamame Loempia, Sushi Sandwiches) | Geen allergenen getoond op de bron | Gemarkeerd als **onbekend** (nooit als ‘allergeenvrij’); verborgen zodra een allergenenfilter actief is |
| Kruisbesmetting | Niet vermeld | Disclaimer bij elk allergenenblok |
| Actuele app-deals | Alleen in de app zelf | “niet kunnen controleren” |
| Klantreviews / beoordelingen | Niet op de site | Niet gebruikt (geen sociale bewijskracht verzonnen) |
| Engelstalige menu-teksten | Niet onderzocht | Productnamen/ingrediënten blijven Nederlands op `/en` |
| Zoekvolumes, CPC, concurrentie | Geen toegang tot zoekwoord.nl/Keyword Planner vanuit deze omgeving | “nog te onderzoeken” in SEA-STRATEGY |
| Uber Eats-aanwezigheid | Genoemd in de debriefing, niet zichtbaar op hayaisushi.nl | Niet op de site vermeld |

## Gevonden verschillen tussen bronnen

| Verschil | Keuze |
|---|---|
| Masterprompt noemt Hayai Red **#E52529**; brandbook (p. 11/15) noemt **#E52931** | Brandbook gevolgd |
| Allergenenpagina vs. menukaart: **Edamame** en **Spicy Edamame** — allergenenpagina: soja; menukaart: lupine + soja | Menukaart (strenger) gebruikt |
| Debriefing: “Tot 3 gratis rolls vanaf €15” | Klopt; de actie loopt volgens gratis.hayaisushi.nl **t/m 30-11-2026** — verdwijnt daarna automatisch van de site |
| Vacaturefilter op /jobs noemt ook **Apeldoorn** en **Hilversum** | Geen bestelvestigingen op de site; niet als vestiging opgenomen |
| /franchise: “opent binnenkort zijn e filiaal” (getal ontbreekt) | Niet overgenomen |
| Vestigingstitel Harderwijk op /contact is “Hayai Sushi Harderwijk” (andere vestigingen: “Hayai {stad}”) | Genormaliseerd naar “Harderwijk” |
| **Hayai roll** staat niet op de menukaart van **Nijmegen** (28/29) | Getoond als “bij 28 van 29 vestigingen”; winkelmand waarschuwt |
| 6 producten hebben afwijkende prijzen per vestiging (o.a. Poké grilled tuna in Amsterdam Zuid €13,50 i.p.v. €15,50; frisdrank €3,50 bij 5 vestigingen) | Prijs per vestiging getoond; zonder vestiging “vanaf”-prijs |
| Algemene voorwaarden: “Laatst bijgewerkt april 2020” | Alleen samenvatting + link naar origineel |

## Merkclaims vs. feiten

Merkclaims (letterlijk, tussen aanhalingstekens, niet getoetst): “Altijd de voordeligste sushi!”, “Gewoon de beste ingrediënten”, “Elke dag verse vis, elke dag verse groenten”, “De beste sushi deals”, “Een snelle bezorging”.
Feiten (controleerbaar op de bron): oprichting 2016 Den Haag, franchise sinds 2018, 29 vestigingen, prijzen, ingrediënten, openingstijden, actievoorwaarden.
