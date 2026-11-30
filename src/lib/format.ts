const eur = new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR" });

export const formatPrice = (n: number | null | undefined) => (n == null ? "—" : eur.format(n));

export function formatDateNL(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("nl-NL", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Ingrediënten uit een officiële beschrijving ("a, b en c") → ["a","b","c"]. */
export function splitIngredients(line: string): string[] {
  return line
    .replace(/^(Binnenkant|Buitenkant):\s*/i, "")
    .split(/,\s*|\s+en\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}
