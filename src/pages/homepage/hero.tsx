"use client";

import Link from "next/link";
import { ArrowRight, ChevronDown, Linkedin, Youtube, Github, Twitter } from "lucide-react";
import { Particles } from "@/components/ui/shadcn-io/particles";
import { LiquidButton } from "@/components/ui/shadcn-io/liquid-button";
import heroImage from '@/assets/hero.jpg';
import { useTheme } from "next-themes";
import { AnimatedH1, AnimatedH4, AnimatedP, AnimatedLink, AnimatedButton } from "@/components/animatedText";
import { PROFILE } from "@/lib/data";

const HeroSection = () => {
  const { theme, systemTheme } = useTheme();
  const currentTheme = theme === "system" ? systemTheme : theme;
  const isDark = currentTheme === "dark";

  return (
    <section className="relative min-h-[calc(100vh-5rem)] flex flex-col justify-center overflow-hidden transition-colors duration-700 bg-white dark:bg-black text-neutral-900 dark:text-white pt-6 pb-16">
      {/* Particles background */}
      <Particles
        className="absolute inset-0 hidden lg:block"
        quantity={240}
        ease={20}
        staticity={1}
        color={isDark ? "#ffffff" : "#000000"}
        size={1.8}
      />

      {/* Main split layout */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-8 sm:py-12">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left / text content */}
          <div className="w-full lg:w-3/5 space-y-8">
            <div className="space-y-5">
              <AnimatedH4 delay={0} className="text-sm sm:text-base font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
                Hey there 👋 — Developer Advocate &amp; Software Engineer
              </AnimatedH4>

              <AnimatedH1
                delay={0.15}
                className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-neutral-900 dark:text-white leading-[1.1]"
              >
                I&apos;m <span className="font-medium">{PROFILE.name}</span>
              </AnimatedH1>

              <AnimatedP
                delay={0.25}
                className={`text-lg sm:text-xl font-light leading-relaxed max-w-2xl ${
                  isDark ? "text-neutral-300" : "text-neutral-600"
                }`}
              >
                Building exceptional software and bridging code with community. I turn complex architectures into intuitive developer tools, actionable documentation, and hands-on technical education.
              </AnimatedP>
            </div>

            {/* Social links */}
            <div className="flex flex-wrap gap-5 sm:gap-7 pt-1">
              <AnimatedLink
                delay={0.4}
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center gap-2 transition-colors duration-200 text-sm font-medium ${
                  isDark ? "text-neutral-400 hover:text-white" : "text-neutral-600 hover:text-neutral-950"
                }`}
              >
                <Github className="w-4 h-4" />
                <span className="tracking-wide">GitHub</span>
              </AnimatedLink>

              <AnimatedLink
                delay={0.45}
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center gap-2 transition-colors duration-200 text-sm font-medium ${
                  isDark ? "text-neutral-400 hover:text-white" : "text-neutral-600 hover:text-neutral-950"
                }`}
              >
                <Linkedin className="w-4 h-4" />
                <span className="tracking-wide">LinkedIn</span>
              </AnimatedLink>

              <AnimatedLink
                delay={0.5}
                href={PROFILE.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center gap-2 transition-colors duration-200 text-sm font-medium ${
                  isDark ? "text-neutral-400 hover:text-white" : "text-neutral-600 hover:text-neutral-950"
                }`}
              >
                <Twitter className="w-4 h-4" />
                <span className="tracking-wide">Twitter</span>
              </AnimatedLink>

              <AnimatedLink
                delay={0.55}
                href={PROFILE.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center gap-2 transition-colors duration-200 text-sm font-medium ${
                  isDark ? "text-neutral-400 hover:text-white" : "text-neutral-600 hover:text-neutral-950"
                }`}
              >
                <Youtube className="w-4 h-4" />
                <span className="tracking-wide">YouTube</span>
              </AnimatedLink>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <AnimatedButton delay={0.65}>
                <Link href="/engineering">
                  <LiquidButton
                    className={`w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl px-6 py-3 border text-sm font-medium cursor-pointer transition-all duration-300 ${
                      isDark
                        ? "border-white/20 hover:border-white/50 text-white"
                        : "border-neutral-300 hover:border-neutral-700 text-neutral-900"
                    }`}
                  >
                    <span>View Engineering Work</span>
                    <ArrowRight className="h-4 w-4" />
                  </LiquidButton>
                </Link>
              </AnimatedButton>

              <AnimatedButton delay={0.7}>
                <Link href="/devrel">
                  <LiquidButton
                    className={`w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl px-6 py-3 border text-sm font-medium cursor-pointer transition-all duration-300 ${
                      isDark
                        ? "border-white/20 hover:border-white/50 text-white"
                        : "border-neutral-300 hover:border-neutral-700 text-neutral-900"
                    }`}
                  >
                    <span>DevRel &amp; Advocacy</span>
                    <ArrowRight className="h-4 w-4" />
                  </LiquidButton>
                </Link>
              </AnimatedButton>

              <AnimatedButton delay={0.75}>
                <Link href="/contact">
                  <LiquidButton
                    className={`w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl px-6 py-3 border text-sm font-medium cursor-pointer transition-all duration-300 ${
                      isDark
                        ? "bg-white text-black border-white hover:bg-neutral-200"
                        : "bg-neutral-900 text-white border-neutral-900 hover:bg-neutral-800"
                    }`}
                  >
                    <span>Get in Touch</span>
                    <ArrowRight className="h-4 w-4" />
                  </LiquidButton>
                </Link>
              </AnimatedButton>
            </div>
          </div>

          {/* Right / Hero Portrait */}
          <div className="w-full sm:w-80 lg:w-2/5 flex items-center justify-center">
            <div className="relative w-full max-w-sm aspect-4/5 rounded-3xl overflow-hidden border border-neutral-200 dark:border-white/10 shadow-2xl bg-neutral-100 dark:bg-neutral-900">
              <img
                src={heroImage.src}
                alt="Laniyan Abdul-Qawi — Developer Advocate & Software Engineer"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 text-white text-xs font-mono backdrop-blur-xs bg-black/40 px-3 py-1.5 rounded-lg border border-white/15 flex items-center justify-between">
                <span>Abuja &amp; Ilorin, Nigeria</span>
                <span className="text-white/70">4+ Years Exp</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width KPI strip below hero split */}
        <div className="mt-14 pt-8 border-t border-neutral-200/80 dark:border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
          {PROFILE.metrics.map((metric, i) => (
            <div key={i} className="space-y-1">
              <div className="text-2xl sm:text-3xl font-light tracking-tight text-neutral-900 dark:text-white tabular-nums">
                {metric.value}
              </div>
              <div className="text-xs uppercase tracking-wider font-medium text-neutral-500 dark:text-neutral-400">
                {metric.label}
              </div>
              <div className="text-xs text-neutral-400 dark:text-neutral-500">
                {metric.context}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hidden md:flex flex-col items-center gap-1.5 mt-4 text-xs font-light text-neutral-400 dark:text-neutral-500 uppercase tracking-widest animate-bounce">
        <span>Explore Pillars</span>
        <ChevronDown className="w-4 h-4" />
      </div>
    </section>
  );
};

export default HeroSection;
