import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const indexable: Array<{ path: string; priority: number }> = [
    { path: "", priority: 1 },
    { path: "/prestations", priority: 0.9 },
    { path: "/galerie", priority: 0.8 },
    { path: "/contact", priority: 0.9 },
  ];
  return indexable.map(({ path, priority }) => ({
    url: `${SITE.url}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority,
  }));
}
