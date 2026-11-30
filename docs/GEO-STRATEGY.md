# GEO-strategie (voorlopig — de GEO-les volgt nog)

Doel: AI-zoekmachines en chatbots kunnen Hayai Sushi correct beschrijven en citeren. **Vermeldingen door AI zijn niet te garanderen.**

## Geïmplementeerd
| Maatregel | Waar |
|---|---|
| Alle informatie als tekst in de HTML (niet alleen in afbeeldingen, canvas of animatie) | overal; Art of the Roll heeft tekst in de DOM; menu heeft server-gerenderde fallback |
| Duidelijke bedrijfsfeiten in één zin | Home, `/over-hayai` (2016 Den Haag, franchise sinds 2018, 29 vestigingen) |
| Consistente merknaam “Hayai Sushi” + “Hayai {stad}” | titels, JSON-LD, footer |
| Gestructureerde productdata (naam, stuks, ingrediënten, allergenen, prijs) | `/menu/[id]` + MenuItem-schema |
| Lokale entiteiten met NAP + openingstijden | 29 vestigingspagina’s + Restaurant-schema |
| FAQ met korte, directe antwoorden en bron | `/contact` + FAQPage-schema |
| Beschrijvende koppen (“Sushi bestellen in Utrecht”, “Allergenen per gerecht”) | overal |
| Bron + controledatum zichtbaar | footer, menu, vestigingen, acties |

## Na de GEO-les aan te vullen
- `llms.txt` met kernfeiten en links (concept, nog niet aangemaakt).
- Testen: vraag ChatGPT/Claude/Perplexity/Gemini “Waar bestel ik voordelige sushi in Den Haag?” vóór en na livegang; noteer of en hoe Hayai genoemd wordt (nog niet uitgevoerd).
- Merkvermeldingen buiten de eigen site (Google Bedrijfsprofiel per vestiging consistent met de site).
