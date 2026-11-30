/**
 * Analytics-voorbereiding. Er wordt NIETS verstuurd zolang:
 *  1. er geen NEXT_PUBLIC_GTM_ID is ingesteld, én
 *  2. de bezoeker geen toestemming (consent) heeft gegeven.
 *
 * Belangrijk onderscheid: `click_order` = klik naar de externe Deliverix-bestelomgeving.
 * Dat is GEEN aankoop. Er wordt nooit een `purchase`-event verstuurd vanuit dit prototype.
 */
export type AnalyticsEvent =
  | "view_item"
  | "select_item"
  | "select_location"
  | "add_to_cart"
  | "remove_from_cart"
  | "begin_checkout"
  | "click_order"
  | "app_download_click"
  | "scroll_experience_complete"
  | "recommendation_click";

const CONSENT_KEY = "hayai-consent-analytics";

export function hasAnalyticsConsent() {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(CONSENT_KEY) === "granted";
}
export function setAnalyticsConsent(granted: boolean) {
  window.localStorage.setItem(CONSENT_KEY, granted ? "granted" : "denied");
}

type DL = { dataLayer?: Record<string, unknown>[] };

export function track(event: AnalyticsEvent, params: Record<string, string | number | null | undefined> = {}) {
  if (typeof window === "undefined") return;
  if (process.env.NODE_ENV === "development") console.debug("[analytics:prototype]", event, params);
  if (!process.env.NEXT_PUBLIC_GTM_ID || !hasAnalyticsConsent()) return;
  const w = window as unknown as DL;
  (w.dataLayer ??= []).push({ event, ...params });
}
