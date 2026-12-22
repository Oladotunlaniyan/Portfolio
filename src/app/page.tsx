import Link from "next/link";
import { ArrowRight, ExternalLink, Github, Sparkles } from "lucide-react";
import HeroSection from "@/components/homepage/hero";
import BuiltWithStrip from "@/components/homepage/built-with-strip";
import SelectedContributions from "@/components/homepage/selected-contributions";
import WritingTalksSection from "@/components/homepage/gallery";
import Newsletter from "@/components/homepage/newsletter";
import { HOME_FEATURED_PROJECTS, STUDIO_PROJECTS } from "@/lib/studio-data";

const SECTION_LABELS = {
  "civic-tech": "Civic Tech",
  commercial: "Commercial",
  "open-source": "Open Source",
} as const;

export default function Home() {
  return (
    <>
      {/* 1. Hero */}
      <HeroSection />

      {/* 1b. Monochrome Organizations & Communities Strip */}
      <BuiltWithStrip />

      {/* 2. About (Editorial Overview) */}
      <section
        id="about"
        className="py-24 sm:py-32 lg:py-40 px-6 border-t border-neutral-200/80 dark:border-white/10 bg-[#faf9f6] dark:bg-[#0a0a0a] text-[#0a0a0a] dark:text-[#f5f0eb] transition-colors"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          {/* Left Sticky Label */}
          <h2 className="md:col-span-3 md:sticky md:top-28 self-start text-xs uppercase tracking-[0.14em] font-medium text-neutral-500 dark:text-[#f5f0eb]/55">
            About
          </h2>

          {/* Right Editorial Narrative */}
          <div className="md:col-span-8 lg:col-span-7">
            <p className="font-display font-medium tracking-[-0.015em] leading-[1.22] text-2xl sm:text-3xl lg:text-[2.65rem] max-w-[28ch] text-neutral-950 dark:text-[#f5f0eb]">
              I&apos;m a developer advocate who builds practical software, educates people and developers, and grows tech communities.
            </p>

            <p className="mt-6 max-w-[52ch] text-base sm:text-lg leading-relaxed text-neutral-600 dark:text-[#f5f0eb]/60 font-normal">
              Over the past four years, I&apos;ve worked across software engineering, edtech, technical documentation, and community leadership in Nigeria—helping everyday people and developers alike understand modern tools and build things that matter.
            </p>

            <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 text-xs uppercase tracking-[0.12em] text-neutral-600 dark:text-[#f5f0eb]/60 border-t border-neutral-200/70 dark:border-white/10">
              <li className="py-3.5 border-b border-neutral-200/70 dark:border-white/10">
                Developer Advocacy
              </li>
              <li className="py-3.5 border-b border-neutral-200/70 dark:border-white/10">
                Tech Education
              </li>
              <li className="py-3.5 border-b border-neutral-200/70 dark:border-white/10">
                Technical Writing
              </li>
              <li className="py-3.5 border-b border-neutral-200/70 dark:border-white/10">
                Full-Stack Engineering
              </li>
              <li className="py-3.5 border-b border-neutral-200/70 dark:border-white/10">
                Community Leadership
              </li>
              <li className="py-3.5 border-b border-neutral-200/70 dark:border-white/10">
                Workshops &amp; Talks
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 2b. Selected Contributions Accordion */}
      <SelectedContributions />

      {/* 3. Featured Projects Spotlight (Curated Outpost Work) */}
      <section className="py-20 sm:py-24 px-6 border-t border-neutral-200/80 dark:border-white/10 bg-white dark:bg-black transition-colors">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.14em] font-medium text-neutral-500 dark:text-[#f5f0eb]/50">
                Selected Work · Outpost
              </span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-neutral-950 dark:text-[#f5f0eb]">
                Featured Engineering
              </h2>
            </div>
            <Link
              href="/studio"
              className="text-sm font-medium text-neutral-600 dark:text-[#f5f0eb]/70 hover:text-[#e54d1d] dark:hover:text-[#ff5c28] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <span>View all {STUDIO_PROJECTS.length} projects in Outpost</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {HOME_FEATURED_PROJECTS.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <Link
                    href="/studio#work"
                    className="block relative aspect-[16/10] w-full rounded-[14px] overflow-hidden border border-neutral-200/80 dark:border-white/10 bg-neutral-100 dark:bg-neutral-900"
                  >
                    <img
                      src={project.image}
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
            ))}
          </div>
        </div>
      </section>

      {/* 4. Writing & Talks Carousel */}
      <WritingTalksSection />

      {/* 5. Substack Newsletter Section */}
      <Newsletter />

      {/* 6. High-Impact Closing CTA */}
      <section className="py-20 px-6 border-t border-neutral-200 dark:border-white/10 bg-neutral-900 text-white transition-colors">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-mono text-neutral-300">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Open for DevRel &amp; Engineering Roles</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-light tracking-tight leading-tight">
            Interested in building exceptional developer ecosystems together?
          </h2>

          <p className="text-base sm:text-lg text-neutral-400 font-light max-w-2xl mx-auto leading-relaxed">
            Whether you&apos;re looking for a developer advocate, a conference keynote speaker, or a full-stack engineer to help scale your developer experience, I&apos;d love to connect.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/contact"
              className="px-6 py-3 rounded-xl bg-white text-neutral-900 font-medium text-sm hover:bg-neutral-200 transition-colors inline-flex items-center gap-2"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/about"
              className="px-6 py-3 rounded-xl border border-white/20 text-white font-medium text-sm hover:bg-white/10 transition-colors"
            >
              <span>Read My Journey</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
