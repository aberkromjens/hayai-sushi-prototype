# UX Honeycomb (Morville) — ontwerpkeuzes en hoe te testen

Er zijn **nog geen gebruikerstests uitgevoerd**. Per onderdeel: wat is toegepast, en hoe het team het kan toetsen.

| Onderdeel | Toegepaste ontwerpkeuzes | Hoe testen |
|---|---|---|
| **Valuable** | Menu direct zichtbaar zonder vestigingskeuze (zwak punt uit debriefing/audit). Prijs per vestiging. Acties met originele voorwaarden. Tegen-verspillingsopties. Doelgroep uit debriefing/brandbook (studenten, young professionals 18–35, gezinnen, prijsbewust, mobile-first) → prijzen en CTA’s altijd zichtbaar. | Doelgroep-, concurrentie- en trendanalyse (debriefing §3, §5, §6) koppelen aan features; interviews met 5 mensen uit de doelgroep. |
| **Desirable** | Cinematic hero, *The Art of the Roll* met echte productfoto’s, sterke Inter-typografie, rode penseelring, donkere stage. | Wireframes vs. eindresultaat vergelijken (UX-iteraties); 5-secondentest “Wat voor merk is dit? Hoe voelt het?”; desirability-woordkaartjes (Microsoft Product Reaction Cards). |
| **Findable** | Navigatie: Menu · Vestigingen · Acties · Over Hayai · Contact (+ footer: allergenen, catering, werken bij, franchise, juridisch). Zoeken in menu op naam én ingrediënt. Vestigingszoeker op plaats/postcode/locatie. SEO (statisch, schema.org), SEA-LP’s, GEO-voorbereiding. | **Cardsorting** (open, 15 kaarten: alle pagina’s + ‘allergenen’, ‘openingstijden’, ‘bezorgkosten’, ‘app’) met 5+ deelnemers; tree test: “Waar vind je de openingstijden van Utrecht?” |
| **Useful** | Winkelmand-prototype met vestigingsbeschikbaarheid, gratis-rolls-indicatie en doorverwijzing naar Deliverix; aanbevelingen; CMS-advies (`CMS-STRATEGY.md`). | Taak: “Stel een bestelling samen voor 2 personen onder € 30 en ga naar afrekenen.” Meet succes/tijd. |
| **Usable** | Max. 3 stappen (brandbook): kiezen → vestiging/bestelwijze → afrekenen. Stappenindicator in winkelmand. “Sla over”-link vóór de scrollervaring. Duidelijke feedback (“Toegevoegd”, badge-bump). | 5 usabilityscenario’s (`TEST-PLAN.md`), think-aloud, SUS-vragenlijst. |
| **Accessible** | Mobile-first, getest op 375px zonder horizontale overflow. Touch targets ≥ 44–48px. Contrast knop-rood 5,81:1. Zichtbare focus. Skip-link. `aria-pressed`/`aria-expanded`/`aria-live`. Allergenentabel met `<th scope>`. Alt-teksten met productnaam + ingrediënten. `prefers-reduced-motion` volledig ondersteund. `lang="en"` op Engelse pagina. | axe DevTools / Lighthouse Accessibility; toetsenbord-only rondgang; VoiceOver (iOS) en TalkBack; zoom 200%. Doel WCAG 2.2 AA (niet gecertificeerd). |
| **Credible** | Alleen geverifieerde data met bron + controledatum op de pagina. Merkclaims als citaat gemarkeerd. Allergenen ‘onbekend’ i.p.v. ‘vrij’. Actie verdwijnt na einddatum. Geen nep-reviews, nep-timers of nep-voorraad. Cialdini ethisch (zie hieronder). | Geloofwaardigheidsvragen na test (“Vertrouw je de prijzen/allergenen?”); expert review door docent. |

## Cialdini — ethisch toegepast
| Principe | Toepassing | Niet gedaan |
|---|---|---|
| Wederkerigheid | Gratis-rolls-actie alleen zolang geldig, met voorwaarden | Geen verzonnen ‘cadeautjes’ |
| Sociale bewijskracht | — (geen echte reviews beschikbaar) | Geen ‘bestseller’, ‘X mensen bestelden’ |
| Autoriteit | Bron + controledatum, allergenentabel, KvK per vestiging | Geen verzonnen keurmerken |
| Schaarste | Alleen echte einddatum (t/m 30-11-2026) | Geen countdown-timers of ‘nog 2 op voorraad’ |
| Commitment & consistentie | Stappen 1-2-3, winkelmand onthoudt keuzes lokaal | Geen verborgen kosten of voorgevinkte opties |
| Sympathie | Tone of voice uit brandbook, je/jij | — |
| Eenheid | 29 lokale pagina’s “Sushi bestellen in {stad}” | — |
