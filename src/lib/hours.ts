import type { DayKey, Hours } from "./content";

export const DAYS: DayKey[] = ["ma", "di", "wo", "do", "vr", "za", "zo"];
export const DAY_LABEL: Record<DayKey, string> = {
  ma: "Maandag", di: "Dinsdag", wo: "Woensdag", do: "Donderdag", vr: "Vrijdag", za: "Zaterdag", zo: "Zondag",
};
const SCHEMA_DAY: Record<DayKey, string> = {
  ma: "Monday", di: "Tuesday", wo: "Wednesday", do: "Thursday", vr: "Friday", za: "Saturday", zo: "Sunday",
};

/** Huidige dag + minuten in Nederlandse tijd. */
export function nowInAmsterdam(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Amsterdam", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false,
  }).formatToParts(date);
  const wd = parts.find((p) => p.type === "weekday")!.value; // Mon..Sun
  const h = +parts.find((p) => p.type === "hour")!.value % 24;
  const m = +parts.find((p) => p.type === "minute")!.value;
  const map: Record<string, DayKey> = { Mon: "ma", Tue: "di", Wed: "wo", Thu: "do", Fri: "vr", Sat: "za", Sun: "zo" };
  return { day: map[wd], minutes: h * 60 + m };
}

const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

function parseRange(v?: string): [number, number] | null {
  if (!v) return null;
  const m = v.match(/(\d{1,2}:\d{2})\s*-\s*(\d{1,2}:\d{2})/);
  if (!m) return null; // "Gesloten" of onbekend
  let [a, b] = [toMin(m[1]), toMin(m[2])];
  if (b <= a) b += 24 * 60; // over middernacht (bijv. 16:00-01:00)
  return [a, b];
}

export type OpenState = { open: boolean; label: string };

/** Open-status op basis van de officiële openingstijden. Alleen client-side gebruiken. */
export function openState(hours: Hours | undefined, date = new Date()): OpenState | null {
  if (!hours) return null;
  const { day, minutes } = nowInAmsterdam(date);
  const idx = DAYS.indexOf(day);
  const prev = DAYS[(idx + 6) % 7];
  // nachtelijke uitloop van gisteren
  const pr = parseRange(hours[prev]);
  if (pr && pr[1] > 1440 && minutes < pr[1] - 1440) {
    return { open: true, label: `Open tot ${hours[prev]!.split("-")[1].trim()}` };
  }
  const r = parseRange(hours[day]);
  if (!r) return { open: false, label: hours[day] ? "Vandaag gesloten" : "Tijden onbekend" };
  if (minutes >= r[0] && minutes < r[1]) return { open: true, label: `Open tot ${hours[day]!.split("-")[1].trim()}` };
  if (minutes < r[0]) return { open: false, label: `Opent om ${hours[day]!.split("-")[0].trim()}` };
  return { open: false, label: "Gesloten voor vandaag" };
}

/** schema.org openingHoursSpecification uit de officiële tijden. */
export function toSchemaHours(hours?: Hours) {
  if (!hours) return [];
  return DAYS.flatMap((d) => {
    const m = hours[d]?.match(/(\d{1,2}:\d{2})\s*-\s*(\d{1,2}:\d{2})/);
    if (!m) return [];
    return [{ "@type": "OpeningHoursSpecification", dayOfWeek: SCHEMA_DAY[d], opens: m[1], closes: m[2] }];
  });
}
