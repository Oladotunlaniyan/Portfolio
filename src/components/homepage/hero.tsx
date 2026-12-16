"use client";

import HeroParticleField from "@/components/hero-particle-field";
import { PROFILE } from "@/lib/data";

const HeroSection = () => {
  const handleScrollDown = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById("pillars");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="top"
      className="relative min-h-[calc(100svh-5rem)] flex flex-col justify-end overflow-hidden bg-[#faf9f6] dark:bg-[#0a0a0a] text-[#0a0a0a] dark:text-[#f5f0eb] transition-colors duration-300 pt-24 pb-10 sm:pb-14 lg:pb-16"
    >
      {/* Interactive particle field */}
      <HeroParticleField />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
        {/* Eyebrow */}
        <p className="text-xs uppercase tracking-[0.14em] font-medium text-neutral-500 dark:text-[#f5f0eb]/55 mb-5 sm:mb-7">
          {PROFILE.tagline}
          <span className="mx-2 text-neutral-300 dark:text-[#f5f0eb]/25" aria-hidden="true">
            ·
          </span>
          <span>Nigeria</span>
        </p>

        {/* Monumental two-line editorial headline */}
        <h1 className="font-display font-semibold tracking-[-0.025em] leading-[0.95] text-[clamp(3.15rem,9vw,8.25rem)] text-neutral-950 dark:text-[#f5f0eb]">
          <span className="sr-only">
            {PROFILE.name} — Building tools people love.
          </span>
          <span className="hero-headline block" aria-hidden="true">
            <span className="block">Building tools</span>
            <span className="block">
              people{" "}
              <em className="italic font-semibold text-[#e54d1d] dark:text-[#ff5c28]">
                love.
              </em>
            </span>
          </span>
        </h1>

        {/* Bottom split row: brief intro left + quiet scroll cue right */}
        <div className="mt-10 sm:mt-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <p className="max-w-[36ch] text-base sm:text-xl leading-relaxed text-neutral-600 dark:text-[#f5f0eb]/60 font-normal">
            Four years across full-stack engineering, technical writing, and community leadership. Now teaching developers how things work.
          </p>

          <a
            href="#pillars"
            onClick={handleScrollDown}
            className="text-xs uppercase tracking-[0.14em] font-medium text-neutral-500 dark:text-[#f5f0eb]/55 hover:text-neutral-950 dark:hover:text-[#f5f0eb] transition-colors shrink-0 self-start sm:self-end"
          >
            Scroll ↓
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
