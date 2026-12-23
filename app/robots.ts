import type { MetadataRoute } from "next";
import { site } from "@/lib/portfolio";

/* Everyone may read the site, search engines and AI assistants included. The AI crawlers are named so
   that the welcome is explicit, not just implied by the wildcard. */
const assistants = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "CCBot"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }, { userAgent: assistants, allow: "/" }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
