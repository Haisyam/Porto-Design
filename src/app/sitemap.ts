import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.siteUrl,
      lastModified: new Date("2026-05-16T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
