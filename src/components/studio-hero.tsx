"use client";

import { motion } from "motion/react";
import { MaskLine, POWER3_OUT, POWER4_OUT } from "@/components/motion-primitives";

function StudioAsterisk({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <polygon points="41,4 59,4 56,41 88,20 97,36 62,50 97,64 88,80 56,59 59,96 41,96 44,59 12,80 3,64 38,50 3,36 12,20 44,41" />
    </svg>
  );
}

export default function StudioHero() {
  return (
    <section
      aria-labelledby="studio-hero-heading"
      className="relative min-h-[calc(100svh-4rem)] sm:min-h-[calc(100svh-5rem)] flex flex-col justify-between px-5 sm:px-6 py-6 sm:py-12 bg-[#faf9f6] dark:bg-[#0e0e0e] text-[#111111] dark:text-[#ece7df] transition-colors duration-500 overflow-hidden"
    >
      {/* Top structural corner marks */}
      <div className="max-w-7xl w-full mx-auto flex items-center justify-between">
        <StudioAsterisk className="w-5 h-5 text-[#e54d1d] dark:text-[#ff5c28]" />
        <span
          aria-hidden="true"
          className="text-xl font-light text-[#e54d1d] dark:text-[#ff5c28] leading-none select-none"
        >
          +
        </span>
      </div>

      {/* Centerpiece typographic lockup & personal intro */}
      <div className="max-w-5xl w-full mx-auto py-10 sm:py-24 flex flex-col items-center text-center">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.72, rotate: -18 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            whileHover={{ rotate: 30 }}
            transition={{ duration: 1.0, ease: POWER4_OUT }}
            className="shrink-0"
          >
            <StudioAsterisk className="w-16 h-16 sm:w-28 sm:h-28 md:w-32 md:h-32 text-neutral-950 dark:text-[#f5f0eb]" />
          </motion.div>

          <h1
            id="studio-hero-heading"
            className="font-display font-bold tracking-[-0.045em] leading-[0.9] text-[clamp(3.2rem,14vw,6.75rem)] text-neutral-950 dark:text-[#f5f0eb]"
          >
            <MaskLine immediate delay={0.12} duration={1.15}>
              Outpost<span className="text-[#e54d1d] dark:text-[#ff5c28]">.</span>
            </MaskLine>
          </h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.34, duration: 0.95, ease: POWER3_OUT }}
          className="mt-7 sm:mt-12 max-w-[56ch] space-y-3.5 sm:space-y-4"
        >
          <p className="font-display italic font-medium text-lg sm:text-xl md:text-[1.4rem] leading-[1.38] tracking-[-0.015em] text-neutral-900 dark:text-[#f5f0eb]">
            A space where I bring ideas to life. I build products for people and businesses, work on things I&apos;ve always wanted to exist, experiment with technology, and explore ideas that could make a difference.
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-neutral-600 dark:text-[#ece7df]/65">
            Some projects are built for others, some come from my own curiosity, and others from problems I believe deserve better solutions.
          </p>
          <p className="text-sm sm:text-base font-medium text-neutral-900 dark:text-[#f5f0eb]">
            This is where they take shape.
          </p>
        </motion.div>
      </div>

      {/* Minimal bottom spacer for balanced vertical framing */}
      <div aria-hidden="true" className="h-5" />
    </section>
  );
}
