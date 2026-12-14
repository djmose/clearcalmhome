import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Tells Google which pages the site has. The brand board (/brand) is left out on purpose.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = `https://${site.domain}`;
  const pages = ["", "/about", "/services", "/contact", "/privacy"];
  return pages.map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
