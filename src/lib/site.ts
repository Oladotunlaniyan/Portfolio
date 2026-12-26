import type { Metadata } from "next";
import { PROFILE } from "@/lib/data";

/** Single source of truth for SEO: metadata, sitemap, robots and JSON-LD all read from here. */
export const SITE = {
  name: PROFILE.name,
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.laniyanabdulqawi.com"
  ).replace(/\/$/, ""),
  title: "Laniyan Abdul-Qawi — Developer Advocate & Software Engineer",
  description:
    "Laniyan Abdul-Qawi is a developer advocate and software engineer in Nigeria who builds practical software, teaches developers, and grows tech communities.",
  locale: "en_US",
  twitter: "@devdotun",
} as const;

export const absoluteUrl = (path = "/") => new URL(path, SITE.url).toString();

const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Laniyan Abdul-Qawi, developer advocate and software engineer",
};

interface PageSeo {
  /** Omit on the home page to use the full site title. */
  title?: string;
  description: string;
  path: string;
}

/**
 * Page metadata with its own canonical and social tags. Next.js replaces (rather than
 * merges) nested `openGraph` objects, so every page needs the complete set.
 */
export function pageMetadata({ title, description, path }: PageSeo): Metadata {
  const socialTitle = title ? `${title} — ${SITE.name}` : SITE.title;
  return {
    title: title ?? { absolute: SITE.title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: SITE.locale,
      url: path,
      title: socialTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      site: SITE.twitter,
      creator: SITE.twitter,
      title: socialTitle,
      description,
      images: [OG_IMAGE],
    },
  };
}
