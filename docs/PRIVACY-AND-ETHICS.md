# Privacy, security en ethiek

## Wat het prototype verwerkt
| Gegeven | Waar | Waarom | Verstuurd? |
|---|---|---|---|
| Winkelmand (product-ID’s, aantallen), gekozen vestiging, bestelwijze, tegen-verspillingskeuzes | `localStorage` (`hayai-prototype-cart-v1`) | Winkelmand onthouden | Nee |
| Allergenen-uitsluitingen | `localStorage` (`hayai-allergen-exclusions`) | Filter + aanbevelingen consistent houden | Nee |
| Locatie (alleen na klik op “Gebruik mijn locatie”) | geheugen van de pagina | Vestigingen op afstand sorteren | Nee, niet opgeslagen |
| Analytics-consent | `localStorage` (`hayai-consent-analytics`) | Voorbereid, standaard uit | Nee |

Geen accounts, geen namen/adressen, geen betalingen, geen cookies van derden, geen tracking. Externe links naar Deliverix openen met `rel="noopener noreferrer"`.

## Analytics (voorbereid, uit)
`src/lib/analytics.ts` definieert events: `view_item`, `select_item`, `select_location`, `add_to_cart`, `remove_from_cart`, `begin_checkout`, `click_order`, `app_download_click`, `scroll_experience_complete`, `recommendation_click`. Er wordt **niets** verstuurd zonder `NEXT_PUBLIC_GTM_ID` én consent. `click_order` = klik naar de externe bestelomgeving; **geen** aankoop — er bestaat geen `purchase`-event. Echte aankoopmeting kan alleen in Deliverix.

Activeren pas na: toestemming Hayai Sushi, cookiebanner met gelijkwaardige weigeroptie, Consent Mode v2, verwerkersovereenkomst Google, bijgewerkte privacyverklaring.

## Security
- Geen API-keys of secrets in de code; `.env.example` bevat alleen publieke instellingen.
- Inputvalidatie: zoekvelden afgekapt (60 tekens), winkelmand uit `localStorage` wordt gevalideerd tegen bestaande product-ID’s en aantallen (1–99).
- JSON-LD wordt ge-escaped (`<` → `<`).
- Headers: `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy` (camera/microfoon uit, geolocatie alleen eigen origin).
- Remote images alleen van `app-assets.nl/chains/4/**`.

## Ethiek
- **Allergenen:** ‘niet vermeld’ wordt nooit als ‘vrij van’ getoond; disclaimer over kruisbesmetting; advies contact op te nemen met de vestiging.
- **Aanbevelingen:** uitlegbaar, geen profilering, geen dark patterns (zie `RECOMMENDATION-SYSTEM.md`).
- **Overtuiging:** Cialdini zonder nep-schaarste, nep-reviews of misleidende prijsvergelijkingen; “ipv”-prijzen alleen als letterlijke tekst van Hayai.
- **Merk:** prototype is duidelijk gemarkeerd als schoolproject, staat op noindex en stuurt bestellingen door naar de echte omgeving.
- **Planningsagenda (apart product):** de debriefing beschrijft locatietracking van bezorgers — dat valt buiten deze website en vraagt een eigen AVG-afweging.
