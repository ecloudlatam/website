import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://ecloudlab.com";

  return [
    {
      url: baseUrl,
      lastModified: "2026-11-14",
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: "2026-11-01",
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: "2026-11-01",
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];
}
