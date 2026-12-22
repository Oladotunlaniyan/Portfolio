import type { Metadata } from "next";
import StudioHero from "@/components/studio-hero";
import StudioWork from "@/components/studio-work";

export const metadata: Metadata = {
  title: "Outpost — Laniyan Abdul-Qawi",
  description:
    "A space where I bring ideas to life across Civic Tech, Freelance work, and Open Source.",
};

export default function StudioPage() {
  return (
    <>
      <StudioHero />
      <StudioWork />
    </>
  );
}
