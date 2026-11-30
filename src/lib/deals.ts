/**
 * Acties per vestiging — alleen voor servercomponenten (komt niet in de browserbundle).
 */
import dealsJson from "@/content/location-deals.json";
import { locations, type LocationDeal } from "./content";

const dealsByLocation = dealsJson.deals as Record<string, LocationDeal[]>;

export function getLocationDeals(slug: string): LocationDeal[] {
  // dubbele regels (komt voor op de bron) samenvoegen
  const seen = new Set<string>();
  return (dealsByLocation[slug] ?? []).filter((d) => {
    const k = d.title + d.text;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}
/** Acties samengevat over alle vestigingen: hoe vaak komt dezelfde actie voor? */
export function dealSummary() {
  const map = new Map<string, LocationDeal & { locations: string[] }>();
  for (const l of locations) {
    for (const d of getLocationDeals(l.slug)) {
      const k = d.title + "|" + d.text;
      if (!map.has(k)) map.set(k, { ...d, locations: [] });
      map.get(k)!.locations.push(l.slug);
    }
  }
  return [...map.values()].sort((a, b) => b.locations.length - a.locations.length);
}
