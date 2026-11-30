#!/usr/bin/env node
/**
 * Integriteitscheck van de content (draait zonder netwerk).
 * Faalt als er verwijzingen naar niet-bestaande producten zijn of als verplichte velden ontbreken.
 */
import fs from "node:fs";

const read = (f) => JSON.parse(fs.readFileSync(f, "utf8"));
const { products } = read("src/content/products.json");
const { locations } = read("src/content/locations.json");
const { deals } = read("src/content/location-deals.json");
const ids = new Set(products.map((p) => p.id));
const errors = [];
const warn = [];
const missing = [];

// Productverwijzingen in de code (rolls, acties, campagnes)
for (const f of ["src/lib/rolls.ts", "src/lib/promotions.ts", "src/lib/campaigns.ts", "src/app/page.tsx"]) {
  const src = fs.readFileSync(f, "utf8");
  for (const m of src.matchAll(/productId:\s*"([a-z0-9-]+)"/g)) if (!ids.has(m[1])) errors.push(`${f}: onbekend product "${m[1]}"`);
  if (f.endsWith("rolls.ts")) for (const m of src.matchAll(/\bid:\s*"([a-z0-9-]+)"/g)) if (!ids.has(m[1])) errors.push(`${f}: onbekend product "${m[1]}"`);
  for (const m of src.matchAll(/productIds:\s*\[([^\]]*)\]/g))
    for (const id of m[1].match(/[a-z0-9-]+/g) ?? []) if (!ids.has(id)) errors.push(`${f}: onbekend product "${id}"`);
}

for (const l of locations) {
  for (const k of ["slug", "name", "street", "postalCode", "city"]) if (!l[k]) errors.push(`vestiging ${l.slug}: ${k} ontbreekt`);
  for (const k of ["phone", "email"]) if (!l[k]) missing.push(`vestiging ${l.slug}: ${k} niet vermeld op bron`);
  if (!l.hours?.delivery && !l.hours?.takeaway) errors.push(`vestiging ${l.slug}: geen openingstijden`);
  for (const d of deals[l.slug] ?? []) if (d.productId && !ids.has(d.productId)) errors.push(`actie ${l.slug}: onbekend product ${d.productId}`);
}
for (const p of products) {
  if (typeof p.price !== "number") errors.push(`product ${p.id}: geen prijs`);
  if (p.allergenStatus === "unknown") warn.push(p.name);
}

console.log(`${products.length} producten · ${locations.length} vestigingen gecontroleerd`);
console.log(`${warn.length} producten zonder allergeneninformatie op de bron (worden als 'onbekend' getoond)`);
if (missing.length) console.log("Ontbrekend op de bron (zie docs/CONTENT-SOURCES.md):\n  " + missing.join("\n  "));
if (errors.length) { console.error("FOUTEN:\n" + errors.join("\n")); process.exit(1); }
console.log("✔ geen fouten");
