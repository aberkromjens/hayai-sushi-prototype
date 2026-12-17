# Motion design

## V2 (30-11-2026) — “Less decoration. More choreography.”

### Referentieanalyse (video’s daadwerkelijk bekeken)
De drie aangeleverde video’s zijn bekeken als frame-reeks (18 frames per video, via een tijdelijke browserpagina; de tijdelijke kopieën zijn daarna verwijderd).

| Referentie | Wat we zagen | Vertaling naar Hayai |
|---|---|---|
| 01 “Nothing stays still” | Zwart + één neonaccent, gigantische condensed kapitalen die het beeld vullen, genummerde blokken (00/03), dunne lijnen, gerasterde beelden | Condensed display-type, rood als enige accent, technische labels, rasterlijnen, hoofdstuknummers |
| 02 wearebrand.io | Doorlopende ‘film’: fullscreen foto’s, licht↔donker-wissels, beelden die van klein kader naar full-bleed groeien | Hoofdstukken die in elkaar overlopen (inkt → rood → rijst → inkt), ‘Find your Hayai’-beeld groeit via clip-path naar fullscreen |
| 03 Envy Apple | Zwevend product centraal, rode neonbalken, product splitst in partjes en komt terug, korte tekstregel per scène | Vijf roll-hoofdstukken: reveal → rotatie → exploded view → reassembly → transitie; neonbalken bij Flamed salmon |

### Wat er gebouwd is
| Onderdeel | Choreografie |
|---|---|
| Hero | Vijf lagen: inkt + raster → “HAYAI” (achter) → roll + penseelring → “SUSHI” rood omlijnd (vóór) → labels/CTA. Entree in pure CSS (masker, roll schuift/draait in, ring tekent zich, labels verschijnen). Scroll: woorden schuiven tegengesteld horizontaal, roll draait 42° en groeit |
| Manifest | Twee schuine banden met merkbelofte en feiten die tegengesteld meebewegen met de scroll |
| The Art of the Roll | 5 gepinde hoofdstukken (`components/home/ArtOfTheRoll.tsx`), elk met eigen thema, compositie (links/rechts/midden), binnenkomst en splitsrichting (horizontaal, verticaal, kwadranten). Gelaagde naam: massief achter, omlijnd vóór het product |
| Menu-verkenning | Gepinde horizontale track; panelen verspringen in hoogte; foto’s bewegen parallax binnen hun kader |
| Acties | Rood campagnevlak, gigantische cijfers (3×, €39,95), meedraaiende penseelring |
| Merkverhaal | “2016” schuift horizontaal; beelden met verschillende parallax-snelheden; daarna een beeld dat van klein kader naar fullscreen groeit |
| Footer | Gigantische “HAYAI SUSHI”-typografie (het logo zelf blijft onaangetast) |

### Exploded view — eerlijk over de techniek
Er bestaan geen losse ingrediëntbeelden. Scène 03 splitst daarom de **echte productfoto** in segmenten (clip-path) die uit elkaar bewegen, terwijl de **geverifieerde ingrediënten** ernaast verschijnen. De segmenten stellen niet elk een ingrediënt voor. Met echte lagen (`assets.layers`) schakelt de scène automatisch om — zie `ASSET-LIST.md`.

### Techniek
- Eén hook `useGsapScene` (lazy GSAP, annuleringsvlag, context-revert, reduced motion) voor alle scènes.
- Positie en animatie zitten in aparte wrappers: GSAP zet `translate: none` en overschreef anders Tailwinds centreer-translate (gevonden in de browsertest).
- Desktop ≥ 900px met beweging: pin + scrub. Mobiel: zelfde opbouw, korte scrub zonder pin. Reduced motion: statisch, alles leesbaar.
- Three.js / React Three Fiber bewust niet gebruikt: zonder echte 3D-modellen zou dat een nagemaakt product opleveren. De fotoreeks-route (`assets.sequence`, canvas) is gebouwd en getest met tijdelijke testframes.

---

# V1 (oorspronkelijke versie)

## Inspiratiebron — eerlijk over wat bekeken is
De TikTok-video van @webloved (`/video/7652425304312384790`) kon vanuit deze ontwikkelomgeving **niet bekeken worden**; alleen de oEmbed-metadata (bestaan van de video, embed-URL) was bereikbaar. De motion is daarom gebaseerd op de **omschrijving in de masterprompt** (scroll-linked product rotation, pinned sections, masking, background interpolation, layered compositions) — niet op een analyse van de video. Laat het team de video zelf naast het resultaat leggen.

## Principes
1. **Elke animatie heeft een functie**: productbeleving, hiërarchie of feedback.
2. **De bezoeker bepaalt het tempo**: alle storytelling is `scrub` (scrollpositie = tijdlijnpositie). Geen autoplay, geen laadscherm, geen scroll-snap of scroll-blokkade.
3. **Terugscrollen speelt terug**: dezelfde tijdlijn, omgekeerd.
4. **Inhoud nooit alleen in animatie**: alle tekst staat in de HTML; zonder JS of met reduced motion is alles direct leesbaar.
5. **GPU-vriendelijk**: alleen `transform`, `opacity`, en één CSS-variabele (`--tint`) voor de gloed.

## The Art of the Roll (`components/home/ArtOfTheRoll.tsx`)
| Fase (per roll, 2 eenheden) | Wat beweegt |
|---|---|
| 0 → 1 binnenkomen | Bord van rechts (xPercent 70→0, rotate −55°→0, scale 0,55→1, opacity 0→1); groot omlijnd ‘ghost’-woord schuift in; gloedkleur interpoleert naar de productkleur |
| 0 → 2 draaien | Het bord draait doorlopend 70° (draaitafel-effect, gekoppeld aan scroll) |
| 0,15 → 0,9 tekst | Naam en eyebrow met **text masking** (regel schuift uit een `overflow:hidden`-masker), ingrediëntchips staggeren in |
| 1,6 → 2,6 uitgaan | Bord naar links (rotate +45°, scale 1,25, fade), tekst naar boven weg |

Pinned stage van `n × 0,9 × viewporthoogte`, `scrub: 0.6`, voortgangsbalk + teller. Event `scroll_experience_complete` bij 98%.
**Skip-link** “Sla over, naar het menu” staat vóór de ervaring.

## Hero
Intro = **pure CSS** (start bij eerste paint, wacht niet op JS): tekstregels uit masker, bord draait in, penseelring tekent zich (1,2 s). Scroll = GSAP scrub: bord draait 38° en zakt, kopij vervaagt — parallax.

## Secundair
Hover: categorienamen schuiven 12px, thumbnails zoomen; knoppen schalen naar 0,97 bij klik; winkelmandicoon ‘bumpt’ bij toevoegen; menu-items op mobiel faden gestaffeld in.

## Fallbacks
| Situatie | Gedrag |
|---|---|
| `prefers-reduced-motion: reduce` | Geen pin, geen scrub; CSS-animaties naar 0,01 ms; verticale lijst met alle rolls |
| Viewport < 768px | Geen pin; lijstweergave met korte scrub-rotatie per roll (lichtere variant) |
| Geen JavaScript | Lijstweergave (server-gerenderd) |
| SEA-landingspagina’s | Geen GSAP — alleen statische layout voor snelheid |

GSAP en ScrollTrigger worden **lazy geïmporteerd** (eigen chunk), zodat ze de eerste weergave niet blokkeren.

## Waarom geen Three.js
Er zijn geen 3D-modellen of fotoreeksen van Hayai-producten. Een nagemaakt 3D-model zou productvorm en ingrediënten verzinnen. Echte foto’s + 2D-rotatie op een donkere stage zijn eerlijker, lichter en sneller. Voor een echte 360°-rotatie: zie de beeldreeks-prompts in `ASSET-LIST.md`.

## Bekend punt
In React StrictMode (dev) startte de async GSAP-initialisatie twee keer, waardoor een ‘wees’-tijdlijn de beginwaarden van de hero verpestte. Opgelost met een annuleringsvlag + expliciete `fromTo`-beginwaarden (zie `ITERATION-LOG.md`).
