import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Lets search engines in, keeps the brand board out, and points them to the sitemap.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/brand" },
    sitemap: `https://${site.domain}/sitemap.xml`,
  };
}
