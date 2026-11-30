# Assetlijst

## In gebruik
| Asset | Bron | Status |
|---|---|---|
| `public/brand/logo-dark.png` (wit logo op Nori zwart) | Aangeleverd logo, alleen witruimte bijgesneden (`sips -c`) | ✅ |
| `public/brand/logo-light.png` (zwart logo op wit) | Aangeleverd logo, alleen witruimte bijgesneden | ✅ |
| Productfoto’s (900×601 jpg, 196 producten waar beschikbaar) | Officiële CDN `app-assets.nl/chains/4/products/{id}.jpg`, via `next/image` | ✅ — gebruik ná goedkeuring Hayai |
| Penseelring (SVG) | Zelf getekend, geïnspireerd op logo-cirkel | ✅ |
| Lettertype Inter | Google Fonts (OFL), self-hosted via `next/font` | ✅ |
| Iconen | lucide-react (ISC) | ✅ |

## Nog aan te leveren
| Asset | Waarom | Prioriteit |
|---|---|---|
| Hoge-resolutie productfoto’s (≥ 2000px) van de 5 Art-of-the-Roll-rolls | Huidige foto’s zijn 900px; scherper op grote schermen | Hoog |
| Vrijstaande productfoto’s (transparante PNG/WebP) | Echte cut-outs i.p.v. radiaal masker | Middel |
| Beeldreeks 24–36 frames per roll (rotatie 0–360°) | Echte scroll-gestuurde productrotatie | Middel |
| Officieel logo als SVG | Scherp op alle formaten, transparant | Middel |
| App-screenshots | App-sectie toont nu een icoon | Laag |
| OG-afbeelding 1200×630 | Social sharing | Laag |

## Gemini-prompts (Engels) — alleen gebruiken na controle & goedkeuring
Gebruik bij elke prompt de **officiële productfoto als referentiebeeld** (`app-assets.nl/chains/4/products/{bestand}`). AI-beelden zijn pas definitief na controle op productvorm, ingrediënten en verhoudingen door het team **en** goedkeuring door Hayai Sushi.

Gemeenschappelijke consistency requirements: same plate and roll count as reference; identical cut, filling layout and topping; 45° camera angle for rolls (brandbook: “45° voor rolls, zacht zijlicht, effen achtergrond”); soft side light from left; pure #231F20 seamless background; 3:2 aspect ratio, 3000×2000 px; photorealistic macro food photography; visible rice grain and fish texture.
Gemeenschappelijke negatives: no extra ingredients, no garnish not in reference, no chopsticks, no text, no logos, no hands, no cartoon or 3D-render look, no change in number of pieces, no sauce drips unless in reference.

| Roll | Bestand referentie | Prompt |
|---|---|---|
| California roll (8 st.) | `de77611db9.jpg` | “Photorealistic macro food photograph of 8 pieces of California roll (uramaki) exactly as in the reference image: crab stick, cucumber, avocado and mayonnaise inside, rice outside coated in orange masago. Arranged in two rows on the same white plate, 45° camera angle, soft warm side light from the left, deep charcoal #231F20 seamless background, shallow depth of field, 3:2, 3000×2000.” + consistency + negatives |
| Hayai roll (8 st.) | `9205b82b47.jpg` | “… 8 pieces of Hayai roll exactly as in the reference: grilled salmon, avocado, mayo, masago and crispy topping …” |
| Tempura ebi roll (8 st.) | `05f10751d1.jpg` | “… 8 pieces of tempura ebi roll exactly as in the reference: fried shrimp, avocado and mayonnaise inside, sesame-coated rice outside …” |
| Flamed salmon roll (8 st.) | `76432e0b56.jpg` | “… 8 pieces of flamed salmon roll exactly as in the reference: cucumber, avocado and tamago inside, topped with lightly torched salmon, teriyaki sauce and mayonnaise …” |
| Softshell dragon roll (8 st.) | `39b4c71188.jpg` | “… 8 pieces of softshell dragon roll exactly as in the reference: shrimp and cucumber inside, outside avocado, teriyaki sauce, mayonnaise, masago and sesame …” |

**Rotatiereeks (per roll):** “Create a sequence of 36 frames of the same plate from the reference, rotating 10° clockwise per frame around the plate centre, camera fixed at 45°, identical lighting and background in every frame, identical roll arrangement — only the rotation changes. Output each frame as 2000×2000 px, transparent or #231F20 background.” Controleer elk frame op consistentie; bij afwijkingen frame opnieuw genereren.
