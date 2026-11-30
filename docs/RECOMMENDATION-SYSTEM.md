# Aanbevelingssysteem (WK3)

## Drie typen (lesstof)
| Type | Werking | Toepasbaar voor Hayai nu? |
|---|---|---|
| Content-based filtering | Aanbevelen op basis van kenmerken van wat je bekijkt/kiest | **Ja** — productkenmerken staan op de menukaart |
| Collaborative filtering | Aanbevelen op basis van gedrag van vergelijkbare gebruikers | Nee — vereist bestel-/klantdata (Deliverix), toestemming en AVG-grondslag |
| Hybrid | Combinatie | Toekomst |

## Wat er gebouwd is (`src/lib/recommend.ts`)
Een **rule-based, content-based prototype**. Het is **geen getraind machine-learningmodel** en gebruikt **geen klantdata**.

**Kenmerken per product** (afgeleid uit naam + officiële beschrijving): zalm, tonijn, garnaal, kip, krab, paling, tofu, ei, avocado, komkommer, crispy/tempura, spicy, geflambeerd, teriyaki, mayo, roomkaas, vegetarisch (alleen als de bron het expliciet zo noemt). Plus producttype (roll, box, bowl, nigiri, …), menucategorie en prijs.

**Score:**
`0,45 · Jaccard(kenmerken) + 0,25 · zelfde type + 0,15 · prijsnabijheid + 0,15 · zelfde categorie`

**Harde regels**
1. Allergenenfilter van de bezoeker gaat **altijd** vóór: producten met uitgesloten allergenen én producten zonder allergeneninformatie worden niet aanbevolen.
2. Met een gekozen vestiging: alleen producten die daar op de menukaart staan.
3. Extra’s, dranken en ijs worden niet aanbevolen.

**Waar zichtbaar**
- Productpagina: “Bekijk vergelijkbare gerechten” met redenlabels (“Ook met zalm, avocado”, “Ook een roll”, “Vergelijkbare prijs”) en uitklapbare uitleg “Hoe kiezen we dit?” (transparantie, n.a.v. Smart Gen Club ‘algorithmic bias’).
- Menu: “Waar heb je zin in?” — expliciete voorkeuren → “Misschien iets voor jou”, gesorteerd op overeenkomst.

**Bewust niet:** “Andere klanten bestelden ook” (geen echte data), ‘bestseller’-labels, profilering, tracking.

## Voorbeeld (gecontroleerd in de browser)
Hayai roll (gegrilde zalm, avocado, mayo, masago, crispy) → Crispy mayo roll, LA roll, Tempura ebi roll, Crispy salmon roll.

## Doorontwikkeling
1. Gewichten valideren met een kleine test (klikratio op aanbevelingen, alleen met consent).
2. Collaborative/hybrid pas met geanonimiseerde, geaggregeerde besteldata uit Deliverix, verwerkersovereenkomst, DPIA en opt-in.
3. Mogelijke echte ML-stap: item-embeddings van ingrediënten; blijft uitlegbaar via redenlabels.
