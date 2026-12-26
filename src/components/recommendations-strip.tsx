"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  LINKEDIN_RECOMMENDATIONS_URL,
  RECOMMENDATIONS,
  type Recommendation,
} from "@/lib/recommendations";
import { MaskLine, Reveal, POWER3_OUT } from "@/components/motion-primitives";

const TONE_CLASSES: Record<Recommendation["tone"], string> = {
  default:
    "bg-white dark:bg-[#121212] border-neutral-200/85 dark:border-white/10",
  sand: "bg-[#f4efe8] dark:bg-[#171513] border-neutral-200/85 dark:border-white/10",
  warm: "bg-[#fbf2ee] dark:bg-[#1a1310] border-[#e54d1d]/20 dark:border-[#ff5c28]/25",
};

function RecommendationCard({
  item,
  onSelect,
}: {
  item: Recommendation;
  onSelect: (item: Recommendation) => void;
}) {
  const previewText = item.paragraphs[0];
  const isLong = item.paragraphs.length > 1 || previewText.length > 260;

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      aria-haspopup="dialog"
      aria-label={`Read recommendation from ${item.name}`}
      className={`group text-left flex flex-col justify-between w-[290px] sm:w-[330px] md:w-[360px] min-h-[260px] md:min-h-[285px] p-[18px] md:p-6 rounded-2xl border transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-neutral-900/40 dark:hover:border-white/30 hover:shadow-[0_18px_30px_-20px_rgba(10,10,10,0.5)] focus-visible:outline-2 focus-visible:outline-[#e54d1d] dark:focus-visible:outline-[#ff5c28] focus-visible:outline-offset-2 cursor-pointer ${TONE_CLASSES[item.tone]}`}
    >
      <div className="space-y-3.5">
        <span
          aria-hidden="true"
          className="block font-display text-[3.75rem] leading-[0.68] font-semibold italic text-[#e54d1d] dark:text-[#ff5c28] h-7 -mb-1 select-none"
        >
          &ldquo;
        </span>

        <p className="text-[0.98rem] md:text-[1.05rem] leading-[1.55] text-neutral-800 dark:text-[#f5f0eb]/88 line-clamp-5">
          {previewText}
        </p>

        {isLong && (
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#e54d1d] dark:text-[#ff5c28] pt-0.5">
            <span>Read full note</span>
            <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        )}
      </div>

      <div className="mt-5 pt-3.5 border-t border-neutral-200/80 dark:border-white/10 flex items-center gap-3 min-w-0">
        <div className="relative w-[46px] h-[46px] rounded-full overflow-hidden shrink-0 ring-2 ring-[#e54d1d]/35 dark:ring-[#ff5c28]/40 bg-neutral-200 dark:bg-neutral-800">
          <img
            src={item.avatar}
            alt=""
            loading="lazy"
            className="w-full h-full object-cover object-top scale-[1.08]"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-[0.98rem] font-semibold leading-tight text-neutral-950 dark:text-[#f5f0eb] truncate">
            {item.name}
          </div>
          <div className="text-[0.8rem] leading-[1.3] text-neutral-500 dark:text-[#f5f0eb]/58 truncate mt-0.5">
            {item.role}
          </div>
        </div>
      </div>
    </button>
  );
}

export default function RecommendationsStrip({
  variant = "home",
}: {
  variant?: "home" | "about";
}) {
  const [paused, setPaused] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  const activeIndex = activeId
    ? RECOMMENDATIONS.findIndex((r) => r.id === activeId)
    : -1;
  const activeItem = activeIndex >= 0 ? RECOMMENDATIONS[activeIndex] : null;

  useEffect(() => {
    if (!activeItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveId(null);
      } else if (e.key === "ArrowRight") {
        const next = (activeIndex + 1) % RECOMMENDATIONS.length;
        setActiveId(RECOMMENDATIONS[next].id);
      } else if (e.key === "ArrowLeft") {
        const prev =
          (activeIndex - 1 + RECOMMENDATIONS.length) % RECOMMENDATIONS.length;
        setActiveId(RECOMMENDATIONS[prev].id);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeItem, activeIndex]);

  const handleSelect = (item: Recommendation) => setActiveId(item.id);
  const handleStep = (delta: number) => {
    if (activeIndex < 0) return;
    const next =
      (activeIndex + delta + RECOMMENDATIONS.length) % RECOMMENDATIONS.length;
    setActiveId(RECOMMENDATIONS[next].id);
  };

  return (
    <section
      id="recommendations"
      aria-labelledby={`rec-heading-${variant}`}
      className={`overflow-x-clip border-t border-neutral-200/80 dark:border-white/10 bg-[#faf9f6] dark:bg-[#0a0a0a] text-[#0a0a0a] dark:text-[#f5f0eb] transition-colors ${
        variant === "about"
          ? "pt-[clamp(56px,7vw,96px)] pb-[clamp(40px,5vw,64px)]"
          : "pt-[clamp(56px,7vw,104px)] pb-[clamp(32px,4vw,56px)]"
      }`}
    >
      {/* Asymmetric bottom-aligned header matching theafolabiamina.com .kw-head */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 grid grid-cols-1 min-[860px]:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] gap-y-[18px] min-[860px]:gap-x-12 items-end">
        <div>
          <h2
            id={`rec-heading-${variant}`}
            className="font-display font-bold tracking-[-0.045em] leading-[1] text-[clamp(2.3rem,5vw,4.3rem)] text-neutral-950 dark:text-[#f5f0eb] max-w-[20ch] text-balance"
          >
            <span className="block">
              <MaskLine
                as="span"
                duration={1.08}
                className="pb-[0.14em] -mb-[0.14em]"
              >
                I am also <span className="rec-highlight">super cool</span>
              </MaskLine>
            </span>
            <span className="block">
              <MaskLine
                as="span"
                delay={0.08}
                duration={1.08}
                className="pb-[0.14em] -mb-[0.14em]"
              >
                to work with.
              </MaskLine>
            </span>
          </h2>
        </div>

        <Reveal y={20} delay={0.14} duration={0.9} className="grid gap-4 justify-items-start">
          <p className="text-[clamp(1.05rem,1.35vw,1.25rem)] leading-[1.55] text-neutral-600 dark:text-[#f5f0eb]/65 max-w-[38ch]">
            Notes from managers, teammates, mentors, and peers I&apos;ve worked and built alongside.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setPaused((prev) => !prev)}
              aria-pressed={paused}
              className="hidden md:inline-flex items-center gap-2 min-h-[40px] px-4 rounded-full border-[1.5px] border-neutral-300 dark:border-white/20 bg-white dark:bg-[#141414] text-[0.82rem] font-semibold leading-none text-neutral-950 dark:text-[#f5f0eb] hover:border-neutral-950 dark:hover:border-white transition-colors cursor-pointer"
            >
              {paused ? (
                <>
                  <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="w-3 h-3 fill-current" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>

            <a
              href={LINKEDIN_RECOMMENDATIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-[0.85rem] font-medium text-neutral-700 dark:text-[#f5f0eb]/78 hover:text-[#e54d1d] dark:hover:text-[#ff5c28] transition-colors whitespace-nowrap"
            >
              <span>View on LinkedIn</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>

      {/* Mobile: Native Scroll-Snap Carousel (zero overflow, easy thumb swipe) */}
      <div className="md:hidden mt-[clamp(32px,4.4vw,60px)]">
        <div
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-5 pb-3.5 scroll-pl-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="region"
          aria-label="LinkedIn recommendations"
        >
          {RECOMMENDATIONS.map((item) => (
            <div key={item.id} className="snap-start shrink-0 flex">
              <RecommendationCard item={item} onSelect={handleSelect} />
            </div>
          ))}
        </div>
      </div>

      {/* Desktop: Edge-Masked Infinite Scrolling Marquee Reel */}
      <div
        className={`hidden md:block marquee-wrapper relative mt-[clamp(36px,4.4vw,60px)] overflow-hidden py-3.5 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)] ${
          paused || activeItem ? "[&_.rec-marquee-track]:[animation-play-state:paused]" : ""
        }`}
      >
        <div className="rec-marquee-track flex w-max animate-marquee-ticker-slow">
          <ul
            aria-label="LinkedIn recommendations"
            className="flex shrink-0 items-stretch gap-5 pr-5"
          >
            {RECOMMENDATIONS.map((item) => (
              <li key={item.id} className="flex shrink-0">
                <RecommendationCard item={item} onSelect={handleSelect} />
              </li>
            ))}
          </ul>

          <ul
            aria-hidden="true"
            className="flex shrink-0 items-stretch gap-5 pr-5"
          >
            {RECOMMENDATIONS.map((item) => (
              <li key={`${item.id}-dup`} className="flex shrink-0">
                <RecommendationCard item={item} onSelect={handleSelect} />
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Full Recommendation Dialog */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setActiveId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="rec-dialog-title"
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.3, ease: POWER3_OUT }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[88svh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-[#faf9f6] dark:bg-[#121212] text-[#0a0a0a] dark:text-[#f5f0eb] border border-neutral-200 dark:border-white/15 shadow-2xl p-6 sm:p-9"
            >
              <button
                type="button"
                onClick={() => setActiveId(null)}
                aria-label="Close recommendation"
                className="absolute top-4 right-4 sm:top-5 sm:right-5 min-w-10 min-h-10 rounded-lg flex items-center justify-center text-neutral-500 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white hover:bg-neutral-200/70 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-4 pr-10">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden shrink-0 ring-2 ring-[#e54d1d]/35 dark:ring-[#ff5c28]/40 bg-neutral-200 dark:bg-neutral-800">
                  <img
                    src={activeItem.avatar}
                    alt={activeItem.name}
                    className="w-full h-full object-cover object-top scale-[1.08]"
                  />
                </div>
                <div className="min-w-0">
                  <h3
                    id="rec-dialog-title"
                    className="font-display text-lg sm:text-xl font-semibold text-neutral-950 dark:text-[#f5f0eb]"
                  >
                    {activeItem.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-[#f5f0eb]/68 leading-snug mt-0.5">
                    {activeItem.role}
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-neutral-500 dark:text-[#f5f0eb]/48 mt-1.5">
                    {activeItem.date} · {activeItem.relationship}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-neutral-200/80 dark:border-white/10 space-y-4">
                {activeItem.paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className="text-[15.5px] sm:text-base leading-[1.72] text-neutral-800 dark:text-[#f5f0eb]/88"
                  >
                    {idx === 0 ? `“${para}` : para}
                    {idx === activeItem.paragraphs.length - 1 ? "”" : ""}
                  </p>
                ))}
              </div>

              <div className="mt-7 pt-5 border-t border-neutral-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    aria-label="Previous recommendation"
                    className="min-w-10 min-h-10 rounded-lg border border-neutral-200 dark:border-white/15 flex items-center justify-center hover:bg-neutral-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    aria-label="Next recommendation"
                    className="min-w-10 min-h-10 rounded-lg border border-neutral-200 dark:border-white/15 flex items-center justify-center hover:bg-neutral-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span className="font-mono text-xs text-neutral-500 dark:text-[#f5f0eb]/50 ml-1 tabular-nums">
                    {activeIndex + 1} / {RECOMMENDATIONS.length}
                  </span>
                </div>

                {activeItem.truncatedOnSource && (
                  <a
                    href={LINKEDIN_RECOMMENDATIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#e54d1d] dark:text-[#ff5c28] hover:underline"
                  >
                    <span>Read full note on LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
