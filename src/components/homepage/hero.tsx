"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { PROFILE } from "@/lib/data";
import { MaskLine, POWER3_OUT, POWER4_OUT } from "@/components/motion-primitives";
import HeroParticleField from "@/components/hero-particle-field";
import blockdagMicImg from "@/assets/hero-slides/hero-blockdag-mic.jpg";
import gdscAlhikmahImg from "@/assets/hero-slides/hero-gdsc-alhikmah.jpg";
import blockdagPodiumImg from "@/assets/hero-slides/hero-blockdag-podium.jpg";
import hultPrizeImg from "@/assets/hero-slides/hero-hult-prize.jpg";

interface HeroSlide {
  id: string;
  src: string;
  alt: string;
  caption: string;
  objectPosition: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "blockdag-mic",
    src: blockdagMicImg.src,
    alt: "Laniyan Abdul-Qawi speaking with a microphone at the BlockDAG Hackathon, Ilorin Innovation Hub",
    caption: "BlockDAG Hackathon · Ilorin Innovation Hub",
    objectPosition: "object-[42%_20%]",
  },
  {
    id: "gdsc-alhikmah",
    src: gdscAlhikmahImg.src,
    alt: "Laniyan Abdul-Qawi addressing student developers at FutureUp '24, Al-Hikmah University",
    caption: "FutureUp '24 · GDSC Al-Hikmah University",
    objectPosition: "object-[55%_24%]",
  },
  {
    id: "blockdag-podium",
    src: blockdagPodiumImg.src,
    alt: "Laniyan Abdul-Qawi speaking from the podium at the BlockDAG Hackathon",
    caption: "Keynote & Hosting · Ilorin Innovation Hub",
    objectPosition: "object-[52%_18%]",
  },
  {
    id: "hult-prize",
    src: hultPrizeImg.src,
    alt: "Laniyan Abdul-Qawi taking notes at the Hult Prize OnCampus University of Ilorin event",
    caption: "Hult Prize OnCampus · University of Ilorin",
    objectPosition: "object-[50%_24%]",
  },
];

const SLIDE_DURATION_MS = 6500;

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [particlesReady, setParticlesReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  // Continuous scroll-linked parallax echoing imamabubakar.com .stage__photo
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [activeIndex, reducedMotion]);

  const handleScrollDown = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById("about");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-label="Introduction"
      className="relative min-h-[calc(100svh-4rem)] sm:min-h-[calc(100svh-5rem)] flex flex-col justify-center sm:justify-end overflow-hidden bg-[#0a0a0a] text-[#f5f0eb] py-12 sm:pt-16 sm:pb-14 lg:pb-16"
    >
      {/* Full-bleed crossfading solo speaking photography backdrop with scroll parallax */}
      <motion.div
        style={reducedMotion ? undefined : { y: bgY }}
        initial={reducedMotion ? false : { scale: 1.08, opacity: 0.7 }}
        animate={reducedMotion ? undefined : { scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: POWER4_OUT }}
        className="absolute inset-0 z-0 overflow-hidden will-change-transform"
        aria-hidden="true"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          const isNext = idx === (activeIndex + 1) % HERO_SLIDES.length;

          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-[1600ms] ease-in-out ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={slide.src}
                fill
                sizes="100vw"
                alt={isActive ? slide.alt : ""}
                loading={idx === 0 || isActive || isNext ? "eager" : "lazy"}
                decoding="async"
                fetchPriority={idx === 0 ? "high" : "low"}
                className={`w-full h-full object-cover ${slide.objectPosition} brightness-[0.8] contrast-[1.08] saturate-[0.88] ${
                  isActive && !reducedMotion ? "animate-hero-ken-burns" : ""
                }`}
              />
            </div>
          );
        })}

        {/* Multi-layer editorial scrims for bulletproof text & navbar contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/85 via-[#0a0a0a]/25 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/95 via-[#0a0a0a]/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/70 via-[#0a0a0a]/25 to-transparent" />
      </motion.div>

      {/* Foreground editorial copy with masked line reveal, interactive particle 'love.', & scroll fade */}
      <motion.div
        style={reducedMotion ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative z-10 w-full will-change-transform"
      >
        <HeroParticleField
          forceDark
          sampleDelayMs={1500}
          onParticlesReady={setParticlesReady}
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-6 text-left">
        {/* Monumental editorial headline — strictly two lines across mobile & desktop */}
        <h1 className="font-display font-semibold tracking-[-0.025em] leading-[0.95] text-[clamp(2.3rem,10.8vw,8.25rem)] text-[#f5f0eb]">
          <span className="sr-only">
            {PROFILE.name} — Building tools people love.
          </span>
          <span className="hero-headline block" aria-hidden="true">
            <MaskLine as="div" immediate delay={0.14} duration={1.15}>
              <span className="whitespace-nowrap">Building tools</span>
            </MaskLine>
            <MaskLine as="div" immediate delay={0.26} duration={1.15}>
              <span className="whitespace-nowrap">
                people{" "}
                <em
                  className={`italic font-semibold text-[#ff5c28] transition-opacity duration-500 ${
                    particlesReady ? "opacity-0" : "opacity-100"
                  }`}
                >
                  love.
                </em>
              </span>
            </MaskLine>
          </span>
        </h1>

        {/* Bottom foot row: brief intro left + slide controls/caption & SCROLL ↓ right */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.44, ease: POWER3_OUT }}
          className="mt-7 sm:mt-14 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 sm:gap-8"
        >
          <p className="max-w-[34ch] sm:max-w-[38ch] text-[15px] sm:text-xl leading-relaxed text-[#f5f0eb]/80 font-normal">
            Four years across software engineering, technical writing, and community leadership — educating people and developers on how things work.
          </p>

          <div className="flex flex-col items-start gap-3.5 sm:flex-row sm:items-end sm:justify-end sm:gap-8 min-w-0 sm:shrink-0">
            {/* Quiet slide indicators + active event caption */}
            <div className="flex flex-col items-start sm:items-end gap-1.5 min-w-0 max-w-full">
              <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.12em] text-[#f5f0eb]/65 leading-snug sm:whitespace-nowrap transition-opacity duration-500">
                {activeSlide.caption}
              </p>
              <div
                className="flex items-center justify-start sm:justify-end gap-0.5"
                role="tablist"
                aria-label="Hero slideshow images"
              >
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show slide ${idx + 1}: ${slide.caption}`}
                      onClick={() => setActiveIndex(idx)}
                      className="group py-2.5 px-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#ff5c28] focus-visible:outline-offset-2"
                    >
                      <span
                        className={`block h-[2px] rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive
                            ? "w-7 bg-[#ff5c28]"
                            : "w-3.5 bg-[#f5f0eb]/30 group-hover:bg-[#f5f0eb]/65"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <a
              href="#about"
              onClick={handleScrollDown}
              className="group text-[11px] sm:text-xs uppercase tracking-[0.16em] font-medium text-[#f5f0eb]/75 hover:text-[#f5f0eb] transition-colors shrink-0 whitespace-nowrap py-1.5 sm:pb-1"
            >
              Scroll{" "}
              <span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0.5">
                ↓
              </span>
            </a>
          </div>
        </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
