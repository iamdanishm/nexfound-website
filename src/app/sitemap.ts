import type { MetadataRoute } from "next";
import { siteUrl } from "./seo";
import { services } from "./services";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...services.map(({ slug }) => `/${slug}`), "/privacy", "/terms"].map(
    (path) => ({ url: siteUrl + path }),
  );
}
