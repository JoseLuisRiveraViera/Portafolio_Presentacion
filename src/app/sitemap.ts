import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// One page serves both languages (chosen by cookie or Accept-Language), so the sitemap lists a single URL.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
