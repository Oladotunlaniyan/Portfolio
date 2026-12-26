import Image from "next/image";
import JsonLd from "@/components/json-ld";
import { homeSchema } from "@/lib/schema";
import { SITE, pageMetadata } from "@/lib/site";
import Link from "next/link";
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import HeroSection from "@/components/homepage/hero";
import BuiltWithStrip from "@/components/homepage/built-with-strip";
import SelectedContributions from "@/components/homepage/selected-contributions";
import WritingTalksSection from "@/components/homepage/gallery";
import RecommendationsStrip from "@/components/recommendations-strip";
import {
  MaskLine,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion-primitives";
import { HOME_FEATURED_PROJECTS, STUDIO_PROJECTS } from "@/lib/studio-data";

const SECTION_LABELS = {
  "civic-tech": "Civic Tech",
  commercial: "Commercial",
  "open-source": "Open Source",
} as const;

export const metadata = pageMetadata({
  description: SITE.description,
  path: "/",
});

export default function Home() {
  return (
    <>
      <JsonLd data={homeSchema} />
      {/* 1. Hero */}
      <HeroSection />

      {/* 1b. Monochrome Organizations & Communities Strip */}
      <BuiltWithStrip />

      {/* 2. About (Editorial Overview) */}
      <section
        id="about"
        className="py-16 sm:py-32 lg:py-40 px-5 sm:px-6 border-t border-neutral-200/80 dark:border-white/10 bg-[#faf9f6] dark:bg-[#0a0a0a] text-[#0a0a0a] dark:text-[#f5f0eb] transition-colors"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          {/* Left Sticky Label */}
          <Reveal className="md:col-span-3 md:sticky md:top-28 self-start" y={20} duration={0.85}>
            <h2 className="text-xs uppercase tracking-[0.14em] font-medium text-neutral-500 dark:text-[#f5f0eb]/55">
              About
            </h2>
          </Reveal>

          {/* Right Editorial Narrative */}
          <div className="md:col-span-8 lg:col-span-7">
            <Reveal y={44} duration={1.1}>
              <p className="font-display font-medium tracking-[-0.015em] leading-[1.22] text-2xl sm:text-3xl lg:text-[2.65rem] max-w-[28ch] text-neutral-950 dark:text-[#f5f0eb]">
                I&apos;m a developer advocate who builds practical software, educates people and developers, and grows tech communities.
              </p>
            </Reveal>

            <Reveal y={28} delay={0.12} duration={0.95}>
              <p className="mt-6 max-w-[52ch] text-base sm:text-lg leading-relaxed text-neutral-600 dark:text-[#f5f0eb]/60 font-normal">
                Over the past four years, I&apos;ve worked across software engineering, edtech, technical documentation, and community leadership in Nigeria—helping everyday people and developers alike understand modern tools and build things that matter.
              </p>
            </Reveal>

            <StaggerGroup
              stagger={0.06}
              delayChildren={0.15}
              className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 text-xs uppercase tracking-[0.12em] text-neutral-600 dark:text-[#f5f0eb]/60 border-t border-neutral-200/70 dark:border-white/10"
            >
              {[
                "Developer Advocacy",
                "Tech Education",
                "Technical Writing",
                "Full-Stack Engineering",
                "Community Leadership",
                "Workshops & Talks",
              ].map((skill) => (
                <StaggerItem key={skill} y={18} duration={0.75}>
                  <div className="py-3.5 border-b border-neutral-200/70 dark:border-white/10">
                    {skill}
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* 2b. Selected Contributions Accordion */}
      <SelectedContributions />

      {/* 3. Featured Projects Spotlight (Curated Outpost Work) */}
      <section className="py-16 sm:py-24 px-5 sm:px-6 border-t border-neutral-200/80 dark:border-white/10 bg-white dark:bg-black transition-colors">
        <div className="max-w-7xl mx-auto space-y-12">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4" y={30}>
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.14em] font-medium text-neutral-500 dark:text-[#f5f0eb]/50 block">
                Selected Work · Outpost
              </span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-neutral-950 dark:text-[#f5f0eb]">
                <MaskLine>Featured Engineering</MaskLine>
              </h2>
            </div>
            <Link
              href="/studio"
              className="group text-sm font-medium text-neutral-600 dark:text-[#f5f0eb]/70 hover:text-[#e54d1d] dark:hover:text-[#ff5c28] inline-flex items-center gap-1.5 transition-colors sm:whitespace-nowrap shrink-0 tabular-nums"
            >
              <span>View all {STUDIO_PROJECTS.length} projects in Outpost</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </Reveal>

          <StaggerGroup
            stagger={0.09}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10"
          >
            {HOME_FEATURED_PROJECTS.map((project) => (
              <StaggerItem key={project.id} y={36} duration={0.95} className="h-full">
              <article
                className="group h-full flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <Link
                    href="/studio#work"
                    className="block relative aspect-[16/10] w-full rounded-[14px] overflow-hidden border border-neutral-200/80 dark:border-white/10 bg-neutral-100 dark:bg-neutral-900"
                  >
                    <Image
                      src={project.image}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      alt={`${project.title} live application preview`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      referrerPolicy="no-referrer"
                    />
                  </Link>

                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
                      <span className="text-[#e54d1d] dark:text-[#ff5c28] font-medium shrink-0">
                        {SECTION_LABELS[project.section]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">
                        {project.domainLabel ?? project.year}
                        {project.collaborative ? " · Team" : ""}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-medium tracking-tight text-neutral-950 dark:text-[#f5f0eb] group-hover:text-[#e54d1d] dark:group-hover:text-[#ff5c28] transition-colors">
                      <Link href="/studio#work">{project.title}</Link>
                    </h3>

                    <p className="text-sm text-neutral-600 dark:text-[#f5f0eb]/65 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-neutral-200/70 dark:border-white/10 flex items-center justify-between text-xs">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Source</span>
                    </a>
                  ) : (
                    <span className="text-neutral-500 dark:text-neutral-500">
                      {project.year}
                    </span>
                  )}

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-neutral-950 dark:text-[#f5f0eb] hover:text-[#e54d1d] dark:hover:text-[#ff5c28] transition-colors"
                    >
                      <span>Visit site</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href="/studio#work"
                      className="inline-flex items-center gap-1 font-medium text-neutral-950 dark:text-[#f5f0eb] hover:text-[#e54d1d] dark:hover:text-[#ff5c28] transition-colors"
                    >
                      <span>View in Outpost</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 4. Writing & Talks Carousel */}
      <WritingTalksSection />

      {/* 4b. LinkedIn Recommendations Strip */}
      <RecommendationsStrip variant="home" />

      {/* 5. Editorial Closing CTA */}
      <section className="py-16 sm:py-32 lg:py-36 px-5 sm:px-6 border-t border-neutral-200/80 dark:border-white/10 bg-[#faf9f6] dark:bg-[#0a0a0a] text-[#0a0a0a] dark:text-[#f5f0eb] transition-colors">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          <Reveal className="md:col-span-3 md:pt-3" y={20} duration={0.85}>
            <h2 className="text-xs uppercase tracking-[0.14em] font-medium text-neutral-500 dark:text-[#f5f0eb]/55">
              Get in Touch
            </h2>
          </Reveal>

          <div className="md:col-span-9 lg:col-span-8 space-y-6">
            <div className="font-display font-medium tracking-[-0.02em] leading-[1.08] text-3xl sm:text-5xl lg:text-[3.5rem] text-neutral-950 dark:text-[#f5f0eb] max-w-[18ch]">
              <MaskLine as="div" duration={1.1}>
                Let&apos;s build something
              </MaskLine>
              <MaskLine as="div" delay={0.1} duration={1.1}>
                worth <span className="text-[#e54d1d] dark:text-[#ff5c28]">sharing.</span>
              </MaskLine>
            </div>

            <Reveal y={24} delay={0.16} duration={0.9}>
              <p className="text-base sm:text-lg leading-relaxed text-neutral-600 dark:text-[#f5f0eb]/65 max-w-[52ch]">
                Whether you&apos;re planning a talk or workshop, building a developer product, or growing a technical community, I&apos;d love to hear from you.
              </p>
            </Reveal>

            <Reveal y={20} delay={0.26} duration={0.85}>
              <div className="pt-4 flex flex-wrap items-center gap-6">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-lg bg-neutral-950 dark:bg-[#f5f0eb] text-white dark:text-[#0a0a0a] hover:bg-[#e54d1d] dark:hover:bg-[#ff5c28] dark:hover:text-white text-sm font-medium transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-neutral-700 dark:text-[#f5f0eb]/75 hover:text-[#e54d1d] dark:hover:text-[#ff5c28] transition-colors"
                >
                  <span>Read my journey</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
