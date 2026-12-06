import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nexfound.in";
  const pageBaseUrl = baseUrl.replace(/\/$/, "");
  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${pageBaseUrl}/privacy`,
    },
    {
      url: `${pageBaseUrl}/terms`,
    },
  ];
}
