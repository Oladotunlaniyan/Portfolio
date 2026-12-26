import type { MetadataRoute } from "next";
import { SITE, absoluteUrl } from "@/lib/site";

/** Everything is crawlable, including by AI search bots. Vercel already noindexes previews. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
    host: SITE.url,
  };
}
