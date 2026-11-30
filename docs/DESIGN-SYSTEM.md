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

Verhouding: 60% licht (rijst/wit) · 30% nori · 10% rood.

## Typografie
Inter via `next/font` (self-hosted, `display: swap`). Display: 900, tracking −0,03em, regelhoogte 0,88–0,95; koppen schalen met `clamp()` (H1 tot ±8,4rem). Body 17/18px, 400/500. Eyebrows: 12px, 800, tracking 0,18em, uppercase.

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
