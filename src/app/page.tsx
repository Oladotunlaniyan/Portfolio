import Link from "next/link";
import { ArrowRight, Code2, Users2, BookOpen, ExternalLink, Sparkles } from "lucide-react";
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

      {/* 2. Core Pillars Gateway */}
      <section id="pillars" className="py-20 px-6 border-t border-neutral-200/80 dark:border-white/10 bg-neutral-50/50 dark:bg-neutral-950/50 transition-colors">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-widest font-mono text-neutral-500 dark:text-neutral-400">
                Core Specializations
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-neutral-900 dark:text-white">
                Code, Advocacy &amp; Community
              </h2>
            </div>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-md font-light">
              A balanced approach connecting high-rigor engineering with empathetic developer enablement and ecosystem growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Pillar 1: Software Engineering */}
            <div className="group relative p-8 rounded-2xl border border-neutral-200/80 dark:border-white/10 bg-white dark:bg-neutral-900/60 hover:border-neutral-400 dark:hover:border-white/25 transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-neutral-100 dark:bg-white/10 flex items-center justify-center text-neutral-900 dark:text-white">
                  <Code2 className="w-6 h-6" />
                </div>
                <div className="text-xs font-mono uppercase text-neutral-400">01. Engineering</div>
                <h3 className="text-2xl font-light text-neutral-900 dark:text-white">
                  Software Engineering
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-light">
                  Production web applications, Next.js architectures, peer-to-peer messaging experiments with Waku, and high-performance digital platforms.
                </p>
                <div className="flex flex-wrap gap-2 pt-2 text-xs text-neutral-500 font-mono">
                  <span>TypeScript</span>
                  <span aria-hidden="true">·</span>
                  <span>Next.js</span>
                  <span aria-hidden="true">·</span>
                  <span>Waku P2P</span>
                  <span aria-hidden="true">·</span>
                  <span>Tailwind</span>
                </div>
              </div>
              <div className="pt-8">
                <Link
                  href="/studio"
                  className="inline-flex items-center gap-2 text-sm font-medium text-neutral-900 dark:text-white group-hover:translate-x-1 transition-transform"
                >
                  <span>Explore Studio</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Pillar 2: DevRel & Education */}
            <div className="group relative p-8 rounded-2xl border border-neutral-200/80 dark:border-white/10 bg-white dark:bg-neutral-900/60 hover:border-neutral-400 dark:hover:border-white/25 transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-neutral-100 dark:bg-white/10 flex items-center justify-center text-neutral-900 dark:text-white">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div className="text-xs font-mono uppercase text-neutral-400">02. DevRel</div>
                <h3 className="text-2xl font-light text-neutral-900 dark:text-white">
                  DevRel &amp; Advocacy
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-light">
                  Crafting technical documentation that developers actually finish reading, recording tutorials, and creating clear developer feedback loops.
                </p>
                <div className="flex flex-wrap gap-2 pt-2 text-xs text-neutral-500 font-mono">
                  <span>Tech Docs</span>
                  <span aria-hidden="true">·</span>
                  <span>Friction Logs</span>
                  <span aria-hidden="true">·</span>
                  <span>Workshops</span>
                  <span aria-hidden="true">·</span>
                  <span>Talks</span>
                </div>
              </div>
              <div className="pt-8">
                <Link
                  href="/workshops"
                  className="inline-flex items-center gap-2 text-sm font-medium text-neutral-900 dark:text-white group-hover:translate-x-1 transition-transform"
                >
                  <span>Speeches &amp; Workshops</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Pillar 3: Community Leadership */}
            <div className="group relative p-8 rounded-2xl border border-neutral-200/80 dark:border-white/10 bg-white dark:bg-neutral-900/60 hover:border-neutral-400 dark:hover:border-white/25 transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-neutral-100 dark:bg-white/10 flex items-center justify-center text-neutral-900 dark:text-white">
                  <Users2 className="w-6 h-6" />
                </div>
                <div className="text-xs font-mono uppercase text-neutral-400">03. Community</div>
                <h3 className="text-2xl font-light text-neutral-900 dark:text-white">
                  Community Building
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-light">
                  Organizing premier conferences like Devfest Ilorin, leading university developer clubs, and mentoring hundreds of rising engineers.
                </p>
                <div className="flex flex-wrap gap-2 pt-2 text-xs text-neutral-500 font-mono">
                  <span>GDG On Campus</span>
                  <span aria-hidden="true">·</span>
                  <span>Devfest</span>
                  <span aria-hidden="true">·</span>
                  <span>Logos Circle</span>
                  <span aria-hidden="true">·</span>
                  <span>Mentorship</span>
                </div>
              </div>
              <div className="pt-8">
                <Link
                  href="/communities"
                  className="inline-flex items-center gap-2 text-sm font-medium text-neutral-900 dark:text-white group-hover:translate-x-1 transition-transform"
                >
                  <span>View Communities</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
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
