# Motion design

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
