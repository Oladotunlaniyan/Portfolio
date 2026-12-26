import JsonLd from "@/components/json-ld";
import { pageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import StudioHero from "@/components/studio-hero";
import StudioWork from "@/components/studio-work";

export const metadata = pageMetadata({
  title: "Outpost: Projects & Open Source",
  description:
    "Explore Outpost, the project portfolio of Laniyan Abdul-Qawi: civic tech for Nigeria, commercial websites, and open source software, with live links.",
  path: "/studio",
});

export default function StudioPage() {
  return (
    <>
      <JsonLd data={pageSchema("CollectionPage", "Outpost", "/studio")} />
      <StudioHero />
      <StudioWork />
    </>
  );
}
