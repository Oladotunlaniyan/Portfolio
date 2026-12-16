"use client";

import { useState, useCallback } from "react";
import HeroParticleField from "@/components/hero-particle-field";
import { PROFILE } from "@/lib/data";

const HeroSection = () => {
  const [particlesActive, setParticlesActive] = useState(false);

  const handleParticlesReady = useCallback((ready: boolean) => {
    setParticlesActive(ready);
  }, []);

  const handleScrollDown = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById("about");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="top"
      className="relative min-h-[calc(100svh-4rem)] sm:min-h-[calc(100svh-5rem)] flex flex-col justify-end overflow-hidden bg-[#faf9f6] dark:bg-[#0a0a0a] text-[#0a0a0a] dark:text-[#f5f0eb] transition-colors duration-300 pt-20 pb-10 sm:pb-14 lg:pb-16"
    >
      {/* Interactive full-field particle dust + stippled word */}
      <HeroParticleField onParticlesReady={handleParticlesReady} />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
        {/* Eyebrow */}
        <p className="text-[11px] sm:text-xs uppercase tracking-[0.16em] font-medium text-neutral-500 dark:text-[#f5f0eb]/55 mb-5 sm:mb-7">
          {PROFILE.tagline}
          <span className="mx-2 text-neutral-300 dark:text-[#f5f0eb]/25" aria-hidden="true">
            ·
          </span>
          <span>Nigeria</span>
        </p>

        {/* Monumental editorial headline: 4 lines on mobile, 2 lines on desktop */}
        <h1 className="font-display font-semibold tracking-[-0.025em] leading-[0.94] text-[clamp(3.4rem,15vw,8.25rem)] text-neutral-950 dark:text-[#f5f0eb]">
          <span className="sr-only">
            {PROFILE.name} — Building tools people love.
          </span>
          <span className="hero-headline block" aria-hidden="true">
            <span className="block">
              Building{" "}
              <span className="block sm:inline">tools</span>
            </span>
            <span className="block">
              <span className="block sm:inline">people </span>
              <em
                className={`italic font-semibold transition-colors duration-300 ${
                  particlesActive
                    ? "text-transparent"
                    : "text-[#e54d1d] dark:text-[#ff5c28]"
                }`}
              >
                love.
              </em>
            </span>
          </span>
        </h1>

        {/* Bottom foot row: brief intro left + SCROLL ↓ tucked right even on phones */}
        <div className="mt-10 sm:mt-14 flex flex-row items-end justify-between gap-4 sm:gap-8">
          <p className="max-w-[26ch] sm:max-w-[36ch] text-[15px] sm:text-xl leading-relaxed text-neutral-600 dark:text-[#f5f0eb]/60 font-normal">
            Four years across software engineering, technical writing, and community leadership — educating people and developers on how things work.
          </p>

          <a
            href="#about"
            onClick={handleScrollDown}
            className="text-[11px] sm:text-xs uppercase tracking-[0.16em] font-medium text-neutral-500 dark:text-[#f5f0eb]/55 hover:text-neutral-950 dark:hover:text-[#f5f0eb] transition-colors shrink-0 whitespace-nowrap pb-1"
          >
            Scroll ↓
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
