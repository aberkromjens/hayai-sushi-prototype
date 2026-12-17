import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartProvider } from "@/components/cart/CartProvider";
import { JsonLd } from "@/components/ui";
import { TrackClicks } from "@/components/TrackClicks";
import { SITE } from "@/lib/site";
import { locations } from "@/lib/content";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "800", "900"], variable: "--font-inter", display: "swap" });
// V2: condensed display (Archivo, variabele breedte-as). Brandbook schrijft Inter voor; condensed display is een bewuste V2-keuze (masterprompt V2).
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Hayai Sushi — Sushi & poké bowls bezorgen of afhalen", template: "%s | Hayai Sushi" },
  description:
    "Sushi, poké bowls en sushiboxen bestellen bij Hayai Sushi. Bezorgen of afhalen bij 29 vestigingen. Elke dag verse vis, elke dag verse groenten.",
  applicationName: "Hayai Sushi (prototype)",
  robots: SITE.allowIndexing ? { index: true, follow: true } : { index: false, follow: false, nocache: true },
  alternates: { canonical: "/", languages: { "nl-NL": "/", en: "/en" } },
  openGraph: { type: "website", locale: "nl_NL", siteName: "Hayai Sushi", images: ["/brand/logo-dark.png"] },
  icons: { icon: "/brand/logo-light.png" },
  appleWebApp: { title: "Hayai Sushi" },
  other: { "apple-itunes-app": "app-id=1579532286" },
};

export const viewport: Viewport = { themeColor: "#231f20", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={`${inter.variable} ${archivo.variable}`}>
      <body>
        <CartProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <TrackClicks />
        </CartProvider>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Hayai Sushi",
            url: SITE.officialUrl,
            logo: `${SITE.url}/brand/logo-light.png`,
            sameAs: [SITE.instagram, SITE.facebook, SITE.appStore, SITE.playStore],
            numberOfLocations: locations.length,
            foundingDate: "2016",
            foundingLocation: "Den Haag",
          }}
        />
      </body>
    </html>
  );
}
