import type { Metadata } from "next";
import { CLUB } from "@/lib/legal";

/**
 * Metadades compartides per a xarxes socials.
 *
 * Next.js substitueix (no fusiona) l'objecte openGraph quan una pagina en
 * defineix un: per aixo cada pagina ha de partir d'aquesta base, o hereta
 * l'og:url i l'og:title de la portada.
 */
export const SITE_NAME = CLUB.nom;

export const SHARE_IMAGE = {
  url: "/data/Logo_cutout.png",
  width: 1089,
  height: 1600,
  alt: "Escut del Club Futbol Juneda",
};

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "ca_ES",
      siteName: SITE_NAME,
      url: path,
      title: `${title} · CF Juneda`,
      description,
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary",
      title: `${title} · CF Juneda`,
      description,
      images: [SHARE_IMAGE.url],
    },
  };
}
