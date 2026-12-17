# Assetlijst (V2)

## Wat er nu is (gecontroleerd in het project)
| Asset | Bron | Kwaliteit voor V2 |
|---|---|---|
| `public/brand/logo-dark.png`, `logo-light.png` | Aangeleverde logo’s (alleen witruimte bijgesneden) | ✅ |
| Productfoto’s 900×601 jpg (CDN `app-assets.nl/chains/4/products/{id}.jpg`) | Officiële Hayai-foto’s | ⚠️ Bruikbaar, maar: niet vrijstaand (zwarte achtergrond + wit bord), lage resolutie, één camerahoek. Sommige foto’s (o.a. poké bowls) hebben een witte achtergrond → inconsistent |
| Penseelring (SVG), Inter + Archivo (OFL), lucide-react | Eigen / open source | ✅ |

Gevolg: de V2-ervaring draait nu op de officiële foto’s met maskers en fotosegmenten (zie `MOTION-DESIGN.md`). Echte vrijstaande producten, rotatie en losse ingrediëntlagen vragen nieuwe assets.

## Hoe nieuwe assets worden ingeschakeld
Zet de bestanden op de paden hieronder en voeg ze toe aan het manifest in `src/lib/rolls.ts`:
```ts
{ id: "california-roll", …, assets: {
    cutout: "/assets/rolls/california-roll/cutout.webp",
    sequence: { pattern: "/assets/rolls/california-roll/seq/frame-{i}.webp", frames: 36 },
    layers: [{ src: "/assets/rolls/california-roll/layer-krabstick.webp", ingredient: "Krabstick" }, …],
} }
```
- `cutout` vervangt de foto in hero/hoofdstuk (geen masker meer nodig).
- `sequence` neemt scène 02 (rotatie) over via canvas — **getest** met 12 tijdelijke testframes.
- `layers` vervangt de fotosegmenten in scène 03 (exploded view) door echte ingrediëntlagen.

## Benodigde assets per roll
Alleen geverifieerde ingrediënten (menukaart hayaisushi.nl, 30-11-2026). Referentie = officiële foto.

| Roll (officiële naam) | Ingrediënten (bron) | Referentiebeeld |
|---|---|---|
| California roll (8 st.) | krabstick, komkommer, avocado, mayonaise | `app-assets.nl/chains/4/products/de77611db9.jpg` |
| Hayai roll (8 st.) | gegrilde zalm, avocado, mayo, masago, crispy | `…/9205b82b47.jpg` |
| Tempura ebi roll (8 st.) | gefrituurde garnalen, avocado, mayonaise | `…/05f10751d1.jpg` |
| Flamed salmon roll (8 st.) | binnen: komkommer, avocado, tamago · buiten: geflambeerde zalm, teriyakisaus, mayonaise, bosui, sesam | `…/76432e0b56.jpg` |
| Softshell dragon roll (8 st.) | binnen: garnaal, komkommer · buiten: avocado, teriyakisaus, mayonaise, masago, sesam | `…/39b4c71188.jpg` |

| Bestandsnaam (per roll `{id}`) | Formaat | Toepassing |
|---|---|---|
| `public/assets/rolls/{id}/cutout.webp` | 3000×3000, transparant, 45° | Hero (California) + scène 01/04/05 |
| `public/assets/rolls/{id}/seq/frame-001…036.webp` | 1600×1600, transparant, 36 frames (10° per frame) | Scène 02 rotatie |
| `public/assets/rolls/{id}/layer-{ingrediënt}.webp` | 2400×2400, transparant, zelfde perspectief als cutout | Scène 03 exploded view |
| `public/assets/rolls/{id}/macro.webp` | 3000×2000 (3:2) | Macrodetail voor achtergrond/overgang |
| `public/assets/hero/california-roll-hero.webp` | 4000×4000, transparant | Hero op grote schermen |

GLB/GLTF-modellen: **niet aanbevolen** — een fotorealistische beeldreeks is eerlijker en lichter dan een benaderd 3D-model.

## Gemini-prompts (Engels)
Gebruik altijd het officiële referentiebeeld. **Pas als definitieve productweergave gebruiken na controle door het team en goedkeuring door Hayai Sushi.**

Gedeeld — *consistency:* “Match the reference photo exactly: same number of pieces, same cut, same filling layout, same topping, same proportions. Photorealistic food photography, visible rice grains and fish texture, soft warm key light from the upper left, subtle rim light, no harsh reflections.”
Gedeeld — *negatives:* “No extra ingredients or garnish not in the reference, no chopsticks, no hands, no text, no logos, no plate unless asked, no cartoon, no illustration, no 3D-render look, no change in piece count.”

**1. Cutout** — `public/assets/rolls/{id}/cutout.webp`
“Isolated photorealistic product shot of {N} pieces of {OFFICIAL NAME} exactly as in the reference image ({INGREDIENTS}). Pieces arranged in the same pattern as the reference, without the plate. Camera 45° from above, 85mm lens look, soft warm key light from the upper left. Fully transparent background (PNG/WebP with alpha), soft natural contact shadow on a separate layer. Square 1:1, 3000×3000 px.” + consistency + negatives

**2. Rotation sequence** — `public/assets/rolls/{id}/seq/frame-001…036.webp`
“Generate 36 frames of the same {OFFICIAL NAME} arrangement from the cutout image, rotating 10° clockwise per frame around the vertical centre axis (turntable). Camera fixed at 45°, identical lighting, identical arrangement — only the rotation changes. Transparent background, 1:1, 1600×1600 px, filenames frame-001 to frame-036.” Controleer elk frame; vervang afwijkende frames.

**3. Ingredient layers** — `public/assets/rolls/{id}/layer-{ingredient}.webp`
“Exploded-view layer for {OFFICIAL NAME}: only the {INGREDIENT} as it appears inside/on this roll in the reference (same cut, same colour, same quantity), floating, same 45° perspective as the cutout, transparent background, 1:1, 2400×2400 px.” Eén bestand per geverifieerd ingrediënt, plus `layer-rijst.webp` en `layer-nori.webp` alléén als die zichtbaar in het referentiebeeld voorkomen (uramaki: rijst buiten, nori binnen).

**4. Macro** — `public/assets/rolls/{id}/macro.webp`
“Extreme macro close-up of one piece of {OFFICIAL NAME} from the reference, showing the cross-section ({INGREDIENTS}), shallow depth of field, warm side light, deep charcoal #141112 background, 3:2, 3000×2000 px.”

**5. Hero** — `public/assets/hero/california-roll-hero.webp`
“Hero product image: 8 pieces of California roll exactly as in the reference (crab stick, cucumber, avocado, mayonnaise inside; rice with orange masago outside), dramatic cinematic lighting, warm key light, red rim light (#E52931) from the right, transparent background, 1:1, 4000×4000 px.”
