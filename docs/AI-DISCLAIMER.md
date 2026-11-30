# AI-disclaimer

Dit prototype is gebouwd met generatieve AI (**Claude Code**, Anthropic) op basis van de masterprompt van het projectteam en de aangeleverde documenten.

## Door AI uitgevoerd
- Analyse van de aangeleverde documenten (lessen WK3/WK4, CMS-onderzoek, debriefing, brandbook, systemenoverzicht).
- Ophalen en structureren van publieke data van hayaisushi.nl (script `scripts/sync-content.mjs`).
- Code: architectuur, componenten, animaties, aanbevelingsmodel, SEO/JSON-LD, SEA-landingspagina’s.
- Teksten: interface-copy, FAQ-formuleringen (op basis van bronteksten), advertentieconcepten, alle documenten in `docs/`.
- Technische tests (typecheck, build, browsercontroles) — zie `TEST-PLAN.md`.

## Niet door AI gegenereerd
- Productfoto’s, logo’s, prijzen, ingrediënten, allergenen, openingstijden, acties: **afkomstig van Hayai Sushi** (hayaisushi.nl) of aangeleverd door het team.
- Er zijn **geen AI-beelden** gebruikt. De Gemini-prompts in `ASSET-LIST.md` zijn voorbereiding, niet uitgevoerd.

## Wanneer wel / niet GenAI (advies voor het brandbook)
| Wel | Niet |
|---|---|
| Code, structuur, eerste tekstversies, varianten van advertentiekoppen (CREATE), sfeerbeelden ter inspiratie | Productfoto’s als ‘echte’ productweergave zonder controle en goedkeuring; prijzen, allergenen, zoekvolumes, reviews of andere feiten |

## Door het team te controleren
1. Alle feiten steekproefsgewijs tegen hayaisushi.nl (prijzen wijzigen; acties dagelijks).
2. Toon en spelling van de interface-teksten.
3. Toestemming Hayai Sushi voor gebruik van foto’s en logo in een publieke demo.
4. Uitvoeren en rapporteren van gebruikerstests, Lighthouse en SEA-cijfers.
5. Het iteratielog aanvullen met eigen prompts.
