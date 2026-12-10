import type { Metadata } from "next";
import { SITE_URL, site } from "@/content/site";

/** Per-page metadata with canonical URL and Open Graph / Twitter cards. */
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
      url: path,
      siteName: site.name,
      title,
      description,
      locale: "en_ZA",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: site.title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og.png"],
    },
  };
}

export const metadataBase = new URL(SITE_URL);
