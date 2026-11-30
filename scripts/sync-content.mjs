#!/usr/bin/env node
/**
 * Content sync — Hayai Sushi prototype
 *
 * Leest de publiek toegankelijke pagina's van https://www.hayaisushi.nl uit en
 * schrijft gestructureerde contentbestanden naar src/content/*.json.
 *
 * - Er wordt NIETS verzonnen: alleen wat letterlijk in de broncode van de
 *   officiële site staat, komt in de JSON terecht.
 * - Ieder bestand krijgt een bron-URL en een controledatum.
 * - Ontbrekende data (bijv. bezorgkosten) wordt NIET ingevuld.
 *
 * Gebruik:  npm run content:sync
 * Offline:  node scripts/sync-content.mjs --from <map met eerder opgeslagen html>
 */
import fs from "node:fs";
import path from "node:path";

const BASE = "https://www.hayaisushi.nl";
const IMG_BASE = "https://app-assets.nl/chains/4/products/";
const OUT = path.resolve("src/content");
const UA = "Mozilla/5.0 (compatible; HvA-SMP-student-prototype; content-check)";
const fromIdx = process.argv.indexOf("--from");
const FROM_DIR = fromIdx > -1 ? process.argv[fromIdx + 1] : null;
const today = new Date().toISOString().slice(0, 10);

async function get(urlPath, localName) {
  if (FROM_DIR) return fs.readFileSync(path.join(FROM_DIR, localName), "utf8");
  const res = await fetch(BASE + urlPath, { headers: { "user-agent": UA } });
  if (!res.ok) throw new Error(`${urlPath} → HTTP ${res.status}`);
  await new Promise((r) => setTimeout(r, 400)); // vriendelijk tempo
  return res.text();
}

const dec = (s) =>
  s
    .replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"')
    .replace(/&euro;/g, "€").replace(/&nbsp;/g, " ").replace(/&eacute;/g, "é").replace(/&#x27;/g, "'");
const lines = (s) =>
  dec(s.replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, ""))
    .split("\n").map((l) => l.replace(/\s+/g, " ").trim()).filter(Boolean);
const slugify = (s) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " en ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const ALLERGEN_LABEL = {
  ei: "Ei", gluten: "Gluten", melk: "Melk", mosterd: "Mosterd", schaaldieren: "Schaaldieren",
  sesamzaad: "Sesamzaad", soja: "Soja", vis: "Vis", lupine: "Lupine", selderij: "Selderij",
  noten: "Noten", pinda: "Pinda", weekdieren: "Weekdieren", sulfiet: "Sulfiet",
};

// ---------- 1. Vestigingen (contactpagina bevat een JS-array met alle vestigingen)
const contact = await get("/contact", "contact.html");
const locRe = /title: "([^"]+)",\s*address: "([^"]*)",\s*phone: "([^"]*)",\s*email: "([^"]*)",\s*kvk: "([^"]*)",[\s\S]*?lat: ([\d.]+),\s*lng: ([\d.]+),[\s\S]*?openinghours: '([\s\S]*?)',/g;
const rawLocs = [];
for (const m of contact.matchAll(locRe)) {
  const hours = {};
  for (const p of m[8].matchAll(/id="(delivery|takeaway|pickup)"[\s\S]*?<\/table>/g)) {
    const o = {};
    for (const r of p[0].matchAll(/<td>(ma|di|wo|do|vr|za|zo)<\/td><td>([^<]*)<\/td>/g)) o[r[1]] = r[2];
    hours[p[1] === "pickup" ? "takeaway" : p[1]] = o;
  }
  rawLocs.push({ title: m[1], address: m[2], phone: m[3], email: m[4], kvk: m[5], lat: +m[6], lng: +m[7], hours });
}

// Slugs uit de officiële navigatie
const home = await get("/", "home.html");
const slugs = [...new Set([...home.matchAll(/href="\/bestellen\/([a-z-]+)"/g)].map((m) => m[1]))];

// ---------- 2. Menukaarten per vestiging
const menus = {};
for (const slug of slugs) {
  const h = await get(`/bestellen/${slug}`, `loc/${slug}.html`);
  const street = (h.match(/itemprop="streetAddress" content="([^"]*)"/) || [])[1];
  const postalCode = (h.match(/itemprop="postalCode" content="([^"]*)"/) || [])[1];
  const items = [];
  const cats = h.split(/<div id="category\d+" class="category[^"]*">/).slice(1);
  for (const cb of cats) {
    const category = lines((cb.match(/<h2>([\s\S]*?)<small/) || [])[1] || "")[0];
    if (!category) continue;
    const parts = cb.split(/<div id="product(\d+)" class="row/);
    for (let i = 1; i < parts.length; i += 2) {
      const pid = parts[i], b = parts[i + 1];
      const name = dec((b.match(/itemprop="name">([^<]*)</) || [])[1] || "").trim();
      if (!name) continue;
      items.push({
        pid,
        name,
        category,
        description: lines((b.match(/itemprop="description">([\s\S]*?)<\/p>/) || [])[1] || ""),
        choices: lines((b.match(/<span>Keuze uit:<\/span>([\s\S]*?)<\/div>/) || [])[1] || "").join(" ").replace(/\s*,\s*/g, ", ") || null,
        allergens: [...new Set([...b.matchAll(/allergens\/nl\/([a-z_-]+)\.png/g)].map((x) => x[1]))],
        image: (b.match(/products\/xs\/([0-9a-f]+\.(?:jpg|png))/) || [])[1] || null,
        price: (() => { const p = (b.match(/itemprop='price' content='([\d.]+)'/) || [])[1]; return p ? +p : null; })(),
      });
    }
  }
  const deals = [...h.matchAll(/<li class="discountScroll" data-item="#product(\d+)">[\s\S]*?<h5>([\s\S]*?)<\/h5>\s*<p>([\s\S]*?)<\/p>/g)]
    .map((d) => ({ pid: d[1], title: lines(d[2]).join(" "), text: lines(d[3]).join(" ") }));
  menus[slug] = { street, postalCode, items, deals };
  console.log(`menu ${slug}: ${items.length} items, ${deals.length} deals`);
}

// ---------- 3. Vestigingen koppelen (contact ↔ menupagina via straatadres)
const locations = slugs.map((slug) => {
  const menu = menus[slug];
  const raw = rawLocs.find((l) => l.address.startsWith(menu.street));
  if (!raw) throw new Error(`Geen contactgegevens gevonden voor ${slug}`);
  const [streetPart, rest] = raw.address.split(/,\s*/);
  const city = rest.replace(/^\d{4}\s?[A-Z]{2}\s*/, "").trim();
  return {
    slug,
    name: raw.title.replace(/^Hayai\s+(Sushi\s+)?/, ""), // bron: "Hayai Sushi Harderwijk" wijkt af
    title: raw.title,
    street: streetPart,
    postalCode: menu.postalCode || rest.match(/\d{4}\s?[A-Z]{2}/)?.[0] || null,
    city,
    phone: raw.phone,
    email: raw.email,
    kvk: raw.kvk,
    lat: raw.lat,
    lng: raw.lng,
    hours: raw.hours,
    orderUrl: `${BASE}/bestellen/${slug}`,
    source: { url: `${BASE}/contact`, menuUrl: `${BASE}/bestellen/${slug}`, checkedAt: today },
  };
}).sort((a, b) => a.name.localeCompare(b.name, "nl"));

// ---------- 4. Canonieke productlijst (één product, prijzen/allergenen per vestiging)
const products = new Map();
for (const [slug, menu] of Object.entries(menus)) {
  for (const it of menu.items) {
    const id = slugify(it.name);
    if (!products.has(id)) {
      const first = it.description[0] || "";
      const piecesMatch = first.match(/^\((\d+)\s*stuks?\)$/i);
      const unitMatch = !piecesMatch && it.description.find((l) => /^(\d+\s*(portie|stokjes?)|\d+\s*ml\b)/i.test(l));
      products.set(id, {
        id,
        name: it.name,
        categories: [],
        description: piecesMatch ? it.description.slice(1) : it.description,
        pieces: piecesMatch ? +piecesMatch[1] : null,
        unit: unitMatch || null,
        choices: it.choices,
        image: it.image ? IMG_BASE + it.image : null,
        imageSmall: it.image ? IMG_BASE + "md/" + it.image : null,
        allergensByLocation: {},
        priceByLocation: {},
      });
    }
    const p = products.get(id);
    if (!p.categories.includes(it.category)) p.categories.push(it.category);
    p.priceByLocation[slug] = it.price;
    p.allergensByLocation[slug] = it.allergens;
  }
}
// Compact opslaan: standaardprijs + afwijkingen; "notAt" = vestigingen zonder dit product.
const productList = [...products.values()].map((p) => {
  const { allergensByLocation, priceByLocation, ...rest } = p;
  const sets = Object.values(allergensByLocation).map((a) => a.slice().sort().join(","));
  const uniq = [...new Set(sets)];
  const allEmpty = uniq.length === 1 && uniq[0] === "";
  const counts = {};
  for (const v of Object.values(priceByLocation)) counts[v] = (counts[v] || 0) + 1;
  const price = +Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
  const priceOverrides = Object.fromEntries(Object.entries(priceByLocation).filter(([, v]) => v !== price));
  return {
    ...rest,
    // Als er op de bron géén allergenen getoond worden, is dat ONBEKEND — niet "allergeenvrij".
    allergenStatus: allEmpty ? "unknown" : uniq.length > 1 ? "varies" : "listed",
    allergens: allEmpty ? [] : uniq.length === 1 ? uniq[0].split(",").filter(Boolean)
      : [...new Set(Object.values(allergensByLocation).flat())].sort(),
    ...(uniq.length > 1 ? { allergensByLocation } : {}),
    price,
    ...(Object.keys(priceOverrides).length ? { priceOverrides } : {}),
    notAt: slugs.filter((s) => !(s in priceByLocation)).sort(),
  };
});

// ---------- 5. Vestigingsacties
const locationDeals = {};
for (const [slug, menu] of Object.entries(menus)) {
  locationDeals[slug] = menu.deals.map((d) => {
    const it = menu.items.find((i) => i.pid === d.pid);
    return { title: d.title, text: d.text, productId: it ? slugify(it.name) : null, productName: it?.name ?? null };
  });
}

fs.mkdirSync(OUT, { recursive: true });
const write = (f, data, compact = false) =>
  fs.writeFileSync(path.join(OUT, f), (compact ? JSON.stringify(data) : JSON.stringify(data, null, 2)) + "\n");
write("locations.json", { checkedAt: today, source: `${BASE}/contact`, locations });
write("products.json", { checkedAt: today, source: `${BASE}/bestellen/{vestiging}`, allergenLabels: ALLERGEN_LABEL, products: productList }, true);
write("location-deals.json", { checkedAt: today, source: `${BASE}/bestellen/{vestiging}`, note: "Acties zoals getoond in het blok 'Acties' op de menukaart per vestiging. Kunnen dagelijks wijzigen.", deals: locationDeals });
console.log(`\n✔ ${locations.length} vestigingen, ${productList.length} unieke producten → src/content`);
