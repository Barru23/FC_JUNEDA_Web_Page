import type { Metadata } from "next";
import { CLUB } from "@/lib/legal";

/**
 * Metadades compartides per a xarxes socials.
 *
 * Next.js substitueix (no fusiona) l'objecte openGraph quan una pagina en
 * defineix un: per aixo cada pagina ha de partir d'aquesta base, o hereta
 * l'og:url i l'og:title de la portada.
 *
 * La imatge per compartir la genera app/opengraph-image.tsx (1200x630). Next
 * l'afegeix sola a les pagines que no defineixen openGraph; les que si (les
 * d'aquest helper) l'han de repetir, o la perden. SHARE_IMAGE es l'escut,
 * per al JSON-LD.
 */
export const SITE_NAME = CLUB.nom;

export const SHARE_IMAGE = {
  url: "/data/Logo_cutout.png",
  width: 1089,
  height: 1600,
  alt: "Escut del Club Futbol Juneda",
};

const SOCIAL_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Club Futbol Juneda — Temporada 26/27",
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
      images: [SOCIAL_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · CF Juneda`,
      description,
      images: [SOCIAL_IMAGE],
    },
  };
}
