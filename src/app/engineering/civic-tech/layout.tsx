import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";

// Hidden from search until the donation wallet in civic-tech-config.ts is filled in.
// To publish: delete `robots` here and add the path to src/app/sitemap.ts.
export const metadata: Metadata = {
  ...pageMetadata({
    title: "Civic Tech Projects",
    description:
      "Public-interest software by Laniyan Abdul-Qawi: emergency response, open tech education, and private communication tools built for communities.",
    path: "/engineering/civic-tech",
  }),
  robots: { index: false, follow: true },
};

export default function CivicTechLayout({ children }: { children: React.ReactNode }) {
  return children;
}
