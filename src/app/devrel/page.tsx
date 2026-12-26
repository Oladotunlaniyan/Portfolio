import JsonLd from "@/components/json-ld";
import { pageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import Link from "next/link";
import { ArrowRight, BookOpen, Mic, Users, Video, FileText, CheckCircle2, ArrowUpRight, Youtube } from "lucide-react";
import { DEVREL_PILLARS, TALKS, PROFILE } from "@/lib/data";
import {
  MaskLine,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion-primitives";

export const metadata = pageMetadata({
  title: "Developer Relations & Advocacy",
  description:
    "How Laniyan Abdul-Qawi approaches developer relations: clear documentation, working sample code, honest feedback loops, talks, and community education.",
  path: "/devrel",
});

export default function DevRelPage() {
  return (
    <div className="py-10 sm:py-20 px-5 sm:px-6 transition-colors duration-500">
      <JsonLd data={pageSchema("WebPage", "Developer Relations", "/devrel")} />
      <div className="max-w-7xl mx-auto space-y-14 sm:space-y-20">
        {/* Header */}
        <div className="max-w-3xl space-y-4 sm:space-y-5">
          <Reveal immediate y={16} duration={0.85}>
            <div className="inline-flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
              <span>Advocacy &amp; Education</span>
              <span aria-hidden="true">·</span>
              <span>Developer Relations</span>
            </div>
          </Reveal>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-neutral-900 dark:text-white">
            <MaskLine immediate delay={0.1} duration={1.12}>
              Developer Relations &amp; Advocacy
            </MaskLine>
          </h1>
          <Reveal immediate y={22} delay={0.22} duration={0.95}>
            <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
              Bridging the gap between engineering teams and developer communities. I combine deep software engineering rigor with clear, empathetic storytelling to build developer tools people love—and teach them why.
            </p>
          </Reveal>
        </div>

        {/* DevRel Philosophy Manifesto Box */}
        <Reveal y={36} duration={1.0}>
          <div className="p-6 sm:p-12 rounded-3xl border border-neutral-200 dark:border-white/10 bg-linear-to-br from-neutral-50 via-white to-neutral-100 dark:from-neutral-900/80 dark:via-neutral-900/40 dark:to-neutral-950">
            <div className="max-w-3xl space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
                DevRel Manifesto
              </span>
              <blockquote className="text-2xl sm:text-3xl md:text-4xl font-light text-neutral-900 dark:text-white leading-tight italic">
                &ldquo;The best developer experience is seamless and respectful of time. Great advocacy isn&apos;t marketing—it&apos;s removing friction so engineers can build great things.&rdquo;
              </blockquote>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 font-light leading-relaxed">
                In my 4 years working with developer communities and software projects, I have seen that adoption does not come from buzzwords; it comes from reliable docs, working sample repos, respectful feedback loops, and human connection on stage and in code reviews.
              </p>
            </div>
          </div>
        </Reveal>

        {/* 3 Pillars */}
        <div className="space-y-8">
          <Reveal y={26}>
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest font-mono text-neutral-500 dark:text-neutral-400">
                Methodology
              </span>
              <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 dark:text-white">
                <MaskLine>The Three Pillars of My Approach</MaskLine>
              </h2>
            </div>
          </Reveal>

          <StaggerGroup stagger={0.09} className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8">
            {DEVREL_PILLARS.map((pillar) => (
              <StaggerItem key={pillar.number} y={32} duration={0.9} className="h-full">
              <div
                className="h-full p-5 sm:p-8 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-900/50 space-y-5 sm:space-y-6 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="text-xs font-mono text-neutral-400 dark:text-neutral-500">
                    {pillar.number}
                  </div>
                  <h3 className="text-xl font-medium text-neutral-900 dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-100 dark:border-white/10 space-y-2.5">
                  {pillar.points.map((point, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-300 font-light">
                      <CheckCircle2 className="w-3.5 h-3.5 text-neutral-400 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        {/* Speaking Engagements & Keynotes */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest font-mono text-neutral-500 dark:text-neutral-400">
                Keynotes &amp; Workshops
              </span>
              <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 dark:text-white">
                Speaking Engagements (40+ Events)
              </h2>
            </div>
            <p className="text-xs text-neutral-500 font-mono">
              University Auditoriums · Tech Conferences · Developer Meetups
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TALKS.map((talk) => (
              <div
                key={talk.id}
                className="group flex flex-col sm:flex-row rounded-2xl border border-neutral-200 dark:border-white/10 overflow-hidden bg-white dark:bg-neutral-900/60 hover:shadow-xl dark:hover:border-white/20 transition-all duration-300"
              >
                <div className="relative sm:w-2/5 aspect-video sm:aspect-auto overflow-hidden bg-neutral-100 dark:bg-neutral-800 shrink-0">
                  <img
                    src={talk.image}
                    alt={talk.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-xs text-white text-[11px] font-mono px-2.5 py-0.5 rounded border border-white/20">
                    {talk.type}
                  </div>
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-neutral-400 font-mono">
                      <span>{talk.venue}</span>
                      <span>{talk.year}</span>
                    </div>
                    <h3 className="text-lg font-medium text-neutral-900 dark:text-white leading-snug">
                      {talk.title}
                    </h3>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                      {talk.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-neutral-100 dark:border-white/10 flex items-center justify-between text-xs">
                    <span className="text-neutral-500 font-mono">{talk.audience}</span>
                    <a
                      href={talk.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-neutral-900 dark:text-white font-medium hover:underline"
                    >
                      <span>Session Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Video & Workshop Content Spotlight */}
        <div className="p-6 sm:p-12 rounded-3xl border border-neutral-200 dark:border-white/10 bg-neutral-900 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-400">
              <Video className="w-4 h-4" />
              <span>Video Tutorials &amp; Masterclasses</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-light tracking-tight">
              Developer Education on YouTube
            </h3>
            <p className="text-sm text-neutral-400 font-light leading-relaxed">
              I regularly produce video tutorials, live-coding sessions, and architectural walk-throughs breaking down modern full-stack web development, frontend performance, and decentralized protocols for hundreds of developers.
            </p>
          </div>

          <a
            href={PROFILE.socials.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto justify-center min-h-[46px] px-6 py-3.5 rounded-xl bg-white text-neutral-900 font-medium text-sm hover:bg-neutral-200 transition-colors inline-flex items-center gap-2.5 shrink-0"
          >
            <Youtube className="w-5 h-5 text-red-600" />
            <span>Visit @laniyanabdulqawi</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Open Source DevRel Guides (from dxdevrel_guides) */}
        <div className="p-6 sm:p-10 rounded-3xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-900/40 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 text-left">
            <div className="text-xs font-mono uppercase tracking-widest text-neutral-400">
              Open Source Advocacy
            </div>
            <h3 className="text-xl sm:text-2xl font-light text-neutral-900 dark:text-white">
              dxdevrel_guides &amp; Developer Best Practices
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 font-light max-w-xl">
              Contributing to community-driven resources documenting Developer Relations methodologies, friction logging frameworks, and onboarding strategies to lower barriers for rising advocates.
            </p>
          </div>
          <a
            href="https://github.com/Tabintel/dxdevrel_guides"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto justify-center min-h-[46px] px-6 py-3 rounded-xl border border-neutral-200 dark:border-white/15 hover:bg-neutral-100 dark:hover:bg-white/10 text-neutral-900 dark:text-white text-xs font-medium transition-colors inline-flex items-center gap-2 shrink-0"
          >
            <span>Explore dxdevrel_guides</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* What I Offer & Collaboration Formats */}
        <div className="space-y-8">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest font-mono text-neutral-500 dark:text-neutral-400">
              Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 dark:text-white">
              How I Support Teams &amp; Ecosystems
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-900/50 space-y-3">
              <FileText className="w-6 h-6 text-neutral-700 dark:text-neutral-300" />
              <h4 className="font-medium text-neutral-900 dark:text-white">Technical Documentation</h4>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                Clear API references, quickstarts, and sample apps engineered to cut developer time-to-first-hello-world.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-900/50 space-y-3">
              <Mic className="w-6 h-6 text-neutral-700 dark:text-neutral-300" />
              <h4 className="font-medium text-neutral-900 dark:text-white">Keynotes &amp; Panels</h4>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                Engaging talks on full-stack architecture, decentralized systems, developer experience, and career growth.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-900/50 space-y-3">
              <Users className="w-6 h-6 text-neutral-700 dark:text-neutral-300" />
              <h4 className="font-medium text-neutral-900 dark:text-white">Community Programs</h4>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                Establishing student campus programs, study jams, hackathons, and ambassador networks.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-900/50 space-y-3">
              <BookOpen className="w-6 h-6 text-neutral-700 dark:text-neutral-300" />
              <h4 className="font-medium text-neutral-900 dark:text-white">Friction Logging</h4>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                Systematic auditing of developer onboarding funnels to identify UX snags and prioritize SDK improvements.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center py-8 space-y-6">
          <h3 className="text-2xl sm:text-3xl font-light text-neutral-900 dark:text-white">
            Looking for a Developer Advocate or Speaker?
          </h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 font-light max-w-lg mx-auto">
            Available for full-time DevRel roles, conference keynotes, technical workshop delivery, and ecosystem consulting.
          </p>
          <Link
            href="/contact"
            className="w-full sm:w-auto justify-center min-h-[46px] inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 font-medium text-sm hover:opacity-90 transition-opacity"
          >
            <span>Discuss DevRel Collaboration</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
