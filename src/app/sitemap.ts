import type { MetadataRoute } from "next";
import { CONTENT_CHECKED_AT, locations, menuProducts } from "@/lib/content";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(CONTENT_CHECKED_AT);
  const staticPaths = ["", "/menu", "/vestigingen", "/acties", "/over-hayai", "/contact", "/allergenen", "/catering", "/franchise", "/werken-bij", "/privacy", "/cookies", "/voorwaarden", "/en"];
  return [
    ...staticPaths.map((p) => ({ url: `${SITE.url}${p}`, lastModified, alternates: p === "" ? { languages: { en: `${SITE.url}/en` } } : undefined })),
    ...locations.map((l) => ({ url: `${SITE.url}/vestigingen/${l.slug}`, lastModified })),
    ...menuProducts.map((p) => ({ url: `${SITE.url}/menu/${p.id}`, lastModified })),
  ];
}
