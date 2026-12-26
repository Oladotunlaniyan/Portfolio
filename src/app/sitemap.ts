import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

/** Indexable pages only. /engineering/civic-tech is noindex, so it is left out. */
const PATHS = ["/", "/about", "/studio", "/communities", "/blog", "/devrel", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: absoluteUrl(path) }));
}
