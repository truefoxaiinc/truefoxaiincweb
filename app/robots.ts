import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { allowsIndexing } from "@/lib/seo-policy";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: ["Googlebot", "Bingbot", "OAI-SearchBot", "GPTBot", "ClaudeBot", "PerplexityBot"], allow: "/", disallow: ["/api/"] }
    ],
    // Leave pages crawlable so noindex can be observed; staging still needs authentication.
    ...(allowsIndexing(process.env) ? { sitemap: `${site.url}/sitemap.xml`, host: site.url } : {})
  };
}
