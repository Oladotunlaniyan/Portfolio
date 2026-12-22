"use client";

import { motion } from "motion/react";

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
      className="relative min-h-[calc(100svh-5rem)] flex flex-col justify-between px-6 py-8 sm:py-12 bg-[#faf9f6] dark:bg-[#0e0e0e] text-[#111111] dark:text-[#ece7df] transition-colors duration-500 overflow-hidden"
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
      <div className="max-w-5xl w-full mx-auto py-16 sm:py-24 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10"
        >
          <motion.div
            whileHover={{ rotate: 30 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="shrink-0"
          >
            <StudioAsterisk className="w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 text-neutral-950 dark:text-[#f5f0eb]" />
          </motion.div>

          <h1
            id="studio-hero-heading"
            className="font-display font-bold tracking-[-0.045em] leading-[0.9] text-6xl sm:text-7xl md:text-8xl lg:text-[6.75rem] text-neutral-950 dark:text-[#f5f0eb]"
          >
            Outpost<span className="text-[#e54d1d] dark:text-[#ff5c28]">.</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 sm:mt-12 max-w-[56ch] space-y-4"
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
