import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

/** Prototype: alles disallow. Bij geautoriseerde productie NEXT_PUBLIC_ALLOW_INDEXING=true zetten. */
export default function robots(): MetadataRoute.Robots {
  if (!SITE.allowIndexing) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/winkelmand", "/lp/"] }],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
