import type { Metadata, Viewport } from "next";
import { Syne, Inter } from "next/font/google";
import "./globals.css";
import { getSiteUrl } from "@/lib/site-url";
import { CLUB } from "@/lib/legal";
import { SHARE_IMAGE, SITE_NAME } from "@/lib/seo";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const HOME_TITLE = "CF Juneda — Club de futbol de Juneda (Lleida) · Temporada 26/27";
const HOME_DESCRIPTION =
  "Web oficial del Club Futbol Juneda, futbol a Juneda (les Garrigues) a Segona Catalana: fes-te soci, botiga, esdeveniments, plantilla i calendari 26/27.";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: HOME_TITLE,
    template: "%s · CF Juneda",
  },
  description: HOME_DESCRIPTION,
  alternates: { canonical: "/" },
  keywords: ["CF Juneda", "Club Futbol Juneda", "futbol", "Juneda", "Les Garrigues", "Lleida", "Segona Catalana"],
  authors: [{ name: CLUB.nom }],
  creator: CLUB.nom,
  openGraph: {
    type: "website",
    locale: "ca_ES",
    url: "/",
    siteName: SITE_NAME,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [SHARE_IMAGE.url],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0A0A0B",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SportsOrganization",
    name: CLUB.nom,
    alternateName: "CF Juneda",
    url: getSiteUrl(),
    logo: `${getSiteUrl()}${SHARE_IMAGE.url}`,
    email: CLUB.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: CLUB.adreca,
      postalCode: CLUB.codiPostal,
      addressLocality: CLUB.poblacio,
      addressRegion: CLUB.provincia,
      addressCountry: "ES",
    },
    sport: "Football",
  };

  return (
    <html lang="ca">
      <body className={`${syne.variable} ${inter.variable}`}>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
