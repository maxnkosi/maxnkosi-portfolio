import type { MetadataRoute } from "next";
import { SITE_URL, disciplines, projects } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/about`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/contact`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/projects`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/projects/audi-e-tron-hmi`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${SITE_URL}/projects/kudusure`, changeFrequency: "yearly", priority: 0.7 },
    ...projects
      .filter((p) => p.slug)
      .map((p) => ({ url: `${SITE_URL}/projects/${p.slug}`, changeFrequency: "yearly" as const, priority: 0.6 })),
    ...disciplines.map((d) => ({ url: `${SITE_URL}/${d.slug}`, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
