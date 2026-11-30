import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Officiële productfoto's van Hayai Sushi (CDN van Deliverix) — worden door Next/Vercel
    // omgezet naar AVIF/WebP in de juiste maat.
    remotePatterns: [{ protocol: "https", hostname: "app-assets.nl", pathname: "/chains/4/**" }],
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    const indexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
    return [
      {
        source: "/:path*",
        headers: [
          // Schoolprototype: standaard niet indexeren om de officiële site niet te beconcurreren.
          ...(indexing ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]),
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self)" },
        ],
      },
    ];
  },
};

export default nextConfig;
