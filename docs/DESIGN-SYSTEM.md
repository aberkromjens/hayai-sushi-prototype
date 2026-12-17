# Design system

Tokens staan in `src/app/globals.css` (`@theme`, Tailwind 4).

## Kleur
| Token | Hex | Gebruik | Bron |
|---|---|---|---|
| `rood` | #E52931 | Accent, max. 10% (penseelring, eyebrows, highlights) | Brandbook |
| `knop` | #C41E26 | Primaire knop; wit erop 5,81:1 (AA) | Brandbook |
| `knop-hover` | #A3191F | Hover | Brandbook |
| `nori` | #231F20 | Tekst, donkere vlakken, product-stage | Brandbook / logo |
| `rijst` | #F4F2EE | Achtergrond | Brandbook |
| `zalm` | #F2856D | Productgloed (California, Flamed salmon) | Brandbook |
| `wasabi` | #6E9A4A | Productgloed (Softshell dragon), “open”-indicator | Brandbook |
| `tempura` | #D99A3D | Productgloed (Tempura ebi) | **Prototype-toevoeging** |
| `grijs` | #6B6B6B | Secundaire tekst (4,9:1 op wit) | Brandbook |
| `inkt` | #141112 | V2: diepste stage-zwart voor cinematische scènes (afgeleid van nori) | **V2-toevoeging** |

Verhouding: 60% licht (rijst/wit) · 30% nori · 10% rood. In V2 zijn enkele vlakken bewust volledig rood (acties, hoofdstuk Hayai roll) als campagnemoment.

## Typografie
**V2:** display = **Archivo**, variabele breedte-as op 62 (extra condensed), gewicht 900, kapitalen, regelhoogte 0,8 (`.display-x`). Body blijft Inter. Technische labels in monospace (`.tech`, 11px, tracking 0,08em). Omlijnde varianten via `.outline-text` (`-webkit-text-fill-color: transparent` + stroke). *Afwijking van het brandbook (Inter Black voor koppen) — bewuste keuze n.a.v. masterprompt V2; ter goedkeuring voorleggen.*

## Grafische taal (V2)
Rode penseelring (origineel SVG), dunne horizontale/verticale lijnen, 12-koloms raster als achtergrond (`.grid-lines`), grote hoofdstuk- en productnummers, neon-lichtbalk (`.neon`, alleen decoratief). Productkaarten zijn editorial: lijn bovenaan, nummer, grote foto zonder afgeronde hoeken, condensed naam, prijs.

**V1-typografie:** Inter via `next/font` (self-hosted, `display: swap`). Display: 900, tracking −0,03em, regelhoogte 0,88–0,95; koppen schalen met `clamp()` (H1 tot ±8,4rem). Body 17/18px, 400/500. Eyebrows: 12px, 800, tracking 0,18em, uppercase.

## Componenten
- **Knoppen** (`.btn`): pill, min. 48px hoog (touch target), varianten primary/dark/ghost/ghost-light/sm.
- **Chips** (`.chip`): 40px+, `aria-pressed` voor filterstatus; `chip-danger` voor allergenen.
- **Velden** (`.field`): 48px, radius 16px.
- **Kaarten**: radius 12px, spaarzaam ingezet; liever editorial lijsten met hairlines (`divide-y`) dan kaartengrids.
- **BrushRing**: origineel SVG-penseelmotief (`pathLength=1`, tekent zich via `stroke-dashoffset`).
- **Logo**: `components/Logo.tsx` kiest automatisch de juiste variant.
- **Focus**: 3px rode outline (wit op donker), altijd zichtbaar via `:focus-visible`.

## Layout
Container max 1320px, padding 20/32/48px. Mobile-first; breakpoints Tailwind (`sm` 640, `md` 768, `lg` 1024, `xl` 1280). Geen horizontale overflow (gemeten op 375px).

## Iconen
lucide-react, stroke 2, 24px-grid (brandbook p. 12).
