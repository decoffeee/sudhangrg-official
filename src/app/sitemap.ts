import type { MetadataRoute } from "next";
import { site } from "@/data/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...(["", "/ne"] as const).map((path) => ({
      url: `${site.url}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path ? 0.9 : 1,
      alternates: { languages: { en: site.url, ne: `${site.url}/ne` } },
    })),
    {
      url: `${site.url}/visit-gorkha`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
