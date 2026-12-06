import type { Metadata } from "next";
import { site } from "./site";

/**
 * Public URL of the live site, used to build absolute links in share previews.
 * Set NEXT_PUBLIC_SITE_URL (e.g. https://foursquareoniru.org) when deploying;
 * on Vercel the production domain is picked up automatically.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const siteTitle = `${site.name} ${site.location}`;

/** The generated share card (src/app/opengraph-image.tsx). */
const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Foursquare Gospel Church Oniru: A Wellspring of Life",
};

/** Per-page title, description and share-card metadata (WhatsApp, IG DMs, X, Facebook, iMessage). */
export function pageMeta(title: string, description: string, path: string): Metadata {
  const fullTitle = `${title} | ${siteTitle}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_NG",
      siteName: siteTitle,
      title: fullTitle,
      description,
      url: path,
      images: [shareImage],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [shareImage] },
  };
}
