import Link from "next/link";
import { ArrowRight, ExternalLink, Sparkles } from "lucide-react";
import HeroSection from "@/components/homepage/hero";
import WritingTalksSection from "@/components/homepage/gallery";
import Newsletter from "@/components/homepage/newsletter";
import { PROJECTS } from "@/lib/data";

export default function Home() {
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 3);

  return (
    <>
      {/* 1. Hero */}
      <HeroSection />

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
              I&apos;m a developer advocate who builds practical web software, technical education, and grassroots developer communities.
            </p>

            <p className="mt-6 max-w-[52ch] text-base sm:text-lg leading-relaxed text-neutral-600 dark:text-[#f5f0eb]/60 font-normal">
              Over the past four years, I&apos;ve worked across full-stack engineering, edtech, open-source documentation, and community leadership in Nigeria—helping thousands of builders learn modern tools and ship real products.
            </p>

            <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap lg:gap-x-6 lg:gap-y-2.5 text-xs uppercase tracking-[0.12em] text-neutral-600 dark:text-[#f5f0eb]/60 border-t border-neutral-200/70 dark:border-white/10 lg:border-t-0">
              <li className="py-3 border-b border-neutral-200/70 dark:border-white/10 lg:py-0 lg:border-b-0">
                Developer Advocacy
              </li>
              <li className="py-3 border-b border-neutral-200/70 dark:border-white/10 lg:py-0 lg:border-b-0 lg:before:content-['·'] lg:before:mr-6 lg:before:text-neutral-300 dark:lg:before:text-[#f5f0eb]/30">
                Technical Writing
              </li>
              <li className="py-3 border-b border-neutral-200/70 dark:border-white/10 lg:py-0 lg:border-b-0 lg:before:content-['·'] lg:before:mr-6 lg:before:text-neutral-300 dark:lg:before:text-[#f5f0eb]/30">
                Full-Stack Engineering
              </li>
              <li className="py-3 border-b border-neutral-200/70 dark:border-white/10 lg:py-0 lg:border-b-0 lg:before:content-['·'] lg:before:mr-6 lg:before:text-neutral-300 dark:lg:before:text-[#f5f0eb]/30">
                Community Leadership
              </li>
              <li className="py-3 border-b border-neutral-200/70 dark:border-white/10 lg:py-0 lg:border-b-0 lg:before:content-['·'] lg:before:mr-6 lg:before:text-neutral-300 dark:lg:before:text-[#f5f0eb]/30">
                Workshops &amp; Talks
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Featured Projects Spotlight */}
      <section className="py-20 px-6 bg-white dark:bg-black transition-colors">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest font-mono text-neutral-500 dark:text-neutral-400">
                Selected Work
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-neutral-900 dark:text-white">
                Featured Engineering
              </h2>
            </div>
            <Link
              href="/studio"
              className="text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white inline-flex items-center gap-1.5"
            >
              <span>View all 6 projects in Studio</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                className="group flex flex-col rounded-2xl border border-neutral-200 dark:border-white/10 overflow-hidden bg-white dark:bg-neutral-900/60 hover:shadow-xl dark:hover:border-white/25 transition-all duration-300"
              >
                <div className="relative aspect-video overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-xs text-white text-[11px] font-mono px-2.5 py-1 rounded-md border border-white/15">
                    {project.category}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-xl font-medium text-neutral-900 dark:text-white group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-3 font-light leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-100 dark:border-white/10 flex items-center justify-between text-xs">
                    <div className="flex flex-wrap items-center gap-1.5 text-neutral-500 font-mono">
                      {project.technologies.slice(0, 3).map((tech, i) => (
                        <span key={tech}>
                          {tech}
                          {i < 2 ? " ·" : ""}
                        </span>
                      ))}
                    </div>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-neutral-900 dark:text-white font-medium hover:underline"
                    >
                      <span>Explore</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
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
