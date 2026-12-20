import type { MetadataRoute } from "next";

import { siteOrigin, sitePages } from "@/lib/site-meta";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return sitePages.map((page) => ({
    url: `${siteOrigin}${page.path}`,
    lastModified,
    changeFrequency: "monthly",
    priority: page.priority,
  }));
}
