import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site";

// Static export: generate sitemap.xml once at build time.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 }];
}
