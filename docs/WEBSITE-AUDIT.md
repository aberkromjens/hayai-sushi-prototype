# Website-audit hayaisushi.nl (30-11-2026)

Onderzocht via de publieke HTML van de homepage, alle 29 `/bestellen/{vestiging}`-pagina’s, /contact, /allergenen, /catering, /jobs, /franchise, /terms, /privacy, /cookies en gratis.hayaisushi.nl.

## Inventaris

| Onderdeel | Gevonden |
|---|---|
| Platform | Deliverix (footer-logo, voorwaarden), thema met Bootstrap 3, jQuery, Owl Carousel |
| Vestigingen | 29: Alkmaar, Almere, Amsterdam West, Amsterdam Zuid, Breda, Capelle aan den IJssel, Delft, Den Bosch, Den Haag, Dordrecht, Gouda, Groningen, Haarlem, Harderwijk, Heemskerk, Leiden, Maastricht, Naaldwijk, Nieuwegein, Nijmegen, Roosendaal, Rotterdam Centrum, Rotterdam Hillegersberg, Rotterdam Zuid, Spijkenisse, Tilburg, Utrecht, Vlaardingen, Zoetermeer |
| Menucategorieën | Acties, Tegen verspilling, Poké Bowls, Speciale Boxen, Sushi boxen, Vegetarische boxen, Nigiri, Sashimi, Hosomaki, Uramaki, Speciale Rolls, Crispy rolls, Temaki, Futo Maki, (Sushi Sandwich bij enkele vestigingen), Bites, Extra’s, Drankjes, Ben & Jerry’s 100 ml / 465 ml |
| Producten | 140–183 per vestiging; 193 unieke gerechten/dranken over alle vestigingen |
| Functies | Bezorgen/Afhalen-keuze, vestigingskeuze, locatiebepaling, zoekveld per menukaart, allergenen-icoontjes per product, NL/EN-schakelaar, VIP-login/account (incl. Apple/Google-login), app-banner |
| Acties | Homepage-slider (Tot 3 gratis rolls; The Tasty Four; Dit wil je proeven), blok ‘Acties’ per menukaart (5 boxacties) |
| App | iOS (id1579532286) en Android (deliverix.appdlx.hayaisushi_nl) |
| SEO | Meta-title “Hayai Sushi \| Altijd voordelig pokebowl en sushi bestellen”, `index, follow`, schema.org Restaurant per vestiging, footerlinks “Sushi bestellen {stad}” |
| Cookies | Google Analytics + functionele PHPSESSID; banner “Koekie er bij?” met alleen “Oké” |

## Sterke punten (behouden)
- Directe keuze Bezorgen/Afhalen; per vestiging een eigen menukaart met prijzen.
- Allergenen per gerecht en een allergenenpagina.
- Tegen-verspillingsopties (geen stokjes/soja/wasabi).
- Lokale URL’s per vestiging (`/bestellen/{stad}`) — goed voor lokale SEO.
- Openingstijden per vestiging, apart voor bezorgen en afhalen.

## Zwakke punten (aangepakt in het prototype)
| Probleem | Oplossing in prototype |
|---|---|
| Menu pas zichtbaar na vestigingskeuze (ook genoemd in debriefing) | `/menu` direct toegankelijk; vestiging optioneel voor prijzen |
| Zeer lange menupagina (~720 KB HTML per vestiging) | Categoriechips, zoeken, filters, aparte productpagina’s |
| Geen ‘over ons’-verhaal (debriefing) | `/over-hayai` met alleen geverifieerde feiten |
| Vestigingsinfo verstopt onder Contact | `/vestigingen` + 29 landingspagina’s met openingstijden |
| Allergenen alleen als icoontjes in tooltips | Tekstlabels, filter, tabel met `<th scope>` |
| Cookiebanner zonder weigeroptie | Prototype plaatst geen trackingcookies |
| Gedateerde uitstraling (Bootstrap 3, Raleway/Open Sans) | Nieuw design system volgens brandbook (Inter, rood ≤10%) |

## Niet gemeten
PageSpeed Insights en de vijfsecondentest op een telefoon zijn **nog niet uitgevoerd** (zie `TEST-PLAN.md` en `SEA-STRATEGY.md`, quickscan).
