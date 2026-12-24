"use client";

import { useState } from "react";
import Link from "next/link";
import {
  HeartHandshake,
  Github,
  ExternalLink,
  ArrowRight,
  Shield,
  Users,
  CheckCircle2,
  Sparkles,
  ArrowLeft,
  LifeBuoy
} from "lucide-react";
import { CIVIC_PROJECTS, CivicProject } from "@/lib/civic-tech-config";
import DonationModal from "@/components/donation-modal";

export default function CivicTechPage() {
  const [isDonationModalOpen, setIsDonationModalOpen] = useState(false);

  return (
    <div className="py-10 sm:py-20 px-5 sm:px-6 transition-colors duration-500">
      <div className="max-w-7xl mx-auto space-y-14 sm:space-y-20">
        {/* Navigation Breadcrumb / Parent link */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/studio"
            className="inline-flex items-center gap-2 min-h-[40px] text-xs font-mono uppercase tracking-wider text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Studio</span>
          </Link>

          <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
            Civic Technology Initiative
          </span>
        </div>

        {/* Hero / Introduction Section */}
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            <Sparkles className="w-4 h-4" />
            <span>Public-Interest Software &amp; Social Impact</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-neutral-900 dark:text-white leading-[1.1]">
            Technology for people. Solutions for the public good.
          </h1>

          <blockquote className="border-l-2 border-emerald-500/60 pl-4 py-1 text-lg sm:text-xl text-neutral-600 dark:text-neutral-300 font-light italic leading-relaxed">
            &ldquo;I believe some of the most important things we can build with technology aren&apos;t necessarily businesses. They&apos;re solutions to problems people face every day. This is where I document the civic technology projects I&apos;ve built and the impact I hope they create.&rdquo;
          </blockquote>

          {/* Primary CTA */}
          <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
            <button
              onClick={() => setIsDonationModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-sm font-medium hover:opacity-90 transition-opacity shadow-sm cursor-pointer"
            >
              <HeartHandshake className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
              <span>Support Civic Tech</span>
            </button>

            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-xl border border-neutral-300 dark:border-white/15 text-neutral-700 dark:text-neutral-300 text-sm font-medium hover:bg-neutral-100 dark:hover:bg-white/5 transition-colors"
            >
              <span>Explore Initiatives</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Civic Tech Philosophy Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 p-5 sm:p-8 rounded-2xl border border-neutral-200 dark:border-white/10 bg-neutral-50/60 dark:bg-neutral-900/40">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-700 dark:text-emerald-400">
              <LifeBuoy className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-medium text-neutral-900 dark:text-white">
              Direct Utility Over Monetization
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
              Every tool is designed to solve an immediate, acute human problem—emergency response, digital access, community coordination—without paywalls or predatory retention tactics.
            </p>
          </div>

          <div className="space-y-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-700 dark:text-emerald-400">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-medium text-neutral-900 dark:text-white">
              Low-Bandwidth Accessibility
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
              Real public tools must work on entry-level smartphones, unstable cellular connectivity, and zero-data environments. Lightweight design is an inclusion requirement.
            </p>
          </div>

          <div className="space-y-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-700 dark:text-emerald-400">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-medium text-neutral-900 dark:text-white">
              Open Governance &amp; Code
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
              Building in the open means public trust. Codebases remain accessible to community contributors, independent auditors, and civic organizations.
            </p>
          </div>
        </div>

        {/* Project Showcase Section */}
        <div id="projects" className="space-y-12">
          <div className="border-b border-neutral-200/80 dark:border-white/10 pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
                Initiatives &amp; Deployments
              </span>
              <h2 className="text-3xl font-light text-neutral-900 dark:text-white tracking-tight mt-1">
                Civic Initiatives
              </h2>
            </div>
            <p className="text-xs font-mono text-neutral-500">
              Documented Public-Interest Solutions
            </p>
          </div>

          {/* Initiatives list (designed as thoughtful case-initiatives, not a generic grid) */}
          <div className="space-y-16">
            {CIVIC_PROJECTS.map((project: CivicProject, idx: number) => {
              const isLead = idx === 0; // Send Help gets premier presentation
              return (
                <div
                  key={project.id}
                  className={`rounded-3xl border ${
                    isLead
                      ? "border-emerald-500/30 bg-gradient-to-b from-emerald-50/20 via-white to-white dark:from-emerald-950/20 dark:via-neutral-900 dark:to-neutral-900 shadow-xl"
                      : "border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-900/60"
                  } overflow-hidden transition-all duration-300`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                    {/* Visual Preview */}
                    <div className="lg:col-span-5 relative aspect-video lg:aspect-auto overflow-hidden bg-neutral-100 dark:bg-neutral-800 border-b lg:border-b-0 lg:border-r border-neutral-200 dark:border-white/10">
                      <img
                        src={project.image}
                        alt={`${project.name} preview`}
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center gap-2">
                        <span className="bg-black/80 backdrop-blur-xs text-white text-xs font-mono px-3 py-1 rounded-md border border-white/20">
                          {project.category}
                        </span>
                        <span className="bg-emerald-600/90 text-white text-[11px] font-mono px-2.5 py-0.5 rounded-md">
                          {project.status}
                        </span>
                      </div>
                    </div>

                    {/* Detailed Initiative Breakdown */}
                    <div className="lg:col-span-7 p-5 sm:p-10 flex flex-col justify-between space-y-6 sm:space-y-8">
                      <div className="space-y-6">
                        {/* Title and Links */}
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                          <div>
                            <div className="text-xs font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">
                              Initiative 0{idx + 1}
                            </div>
                            <h3 className="text-2xl sm:text-3xl font-light text-neutral-900 dark:text-white">
                              {project.name}
                            </h3>
                            <p className="text-sm text-neutral-500 dark:text-neutral-400 font-light mt-1">
                              {project.tagline}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2.5 rounded-xl border border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-white/10 transition-colors"
                                aria-label={`Source code for ${project.name}`}
                              >
                                <Github className="w-4 h-4" />
                              </a>
                            )}
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-neutral-100 dark:bg-white/10 text-xs font-medium text-neutral-900 dark:text-white hover:bg-neutral-200 dark:hover:bg-white/20 transition-colors"
                              >
                                <span>Live System</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        </div>

                        {/* Structured Sections: Problem, Solution, Role, Impact */}
                        <div className="space-y-4 pt-2">
                          {/* The Problem */}
                          <div className="p-4 rounded-xl bg-neutral-50 dark:bg-white/5 border border-neutral-100 dark:border-white/5 space-y-1">
                            <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span>
                              The Problem It Addresses
                            </h4>
                            <p className="text-sm text-neutral-700 dark:text-neutral-300 font-light leading-relaxed">
                              {project.problem}
                            </p>
                          </div>

                          {/* What the Solution Does */}
                          <div className="p-4 rounded-xl bg-neutral-50 dark:bg-white/5 border border-neutral-100 dark:border-white/5 space-y-1">
                            <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                              What the Solution Does
                            </h4>
                            <p className="text-sm text-neutral-700 dark:text-neutral-300 font-light leading-relaxed">
                              {project.solution}
                            </p>
                          </div>

                          {/* Contribution & Role */}
                          <div className="space-y-1">
                            <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                              My Contribution &amp; Role
                            </h4>
                            <p className="text-sm text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                              {project.roleAndContribution}
                            </p>
                          </div>

                          {/* Impact */}
                          <div className="space-y-1">
                            <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                              Impact &amp; Achievements
                            </h4>
                            <p className="text-sm text-neutral-600 dark:text-neutral-400 font-light leading-relaxed flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                              <span>{project.impact}</span>
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Tech stack tags */}
                      <div className="pt-6 border-t border-neutral-100 dark:border-white/10 flex flex-wrap items-center gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs font-mono px-2.5 py-1 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Support Callout Banner */}
        <div className="p-6 sm:p-12 rounded-3xl border border-emerald-500/20 bg-neutral-950 text-white relative overflow-hidden">
          <div className="relative z-10 max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400">
              <HeartHandshake className="w-4 h-4" />
              <span>Sustaining Public-Good Technology</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-light tracking-tight">
              Help me build more solutions for the public good.
            </h3>
            <p className="text-sm sm:text-base text-neutral-400 font-light leading-relaxed">
              Civic technology initiatives don&apos;t charge users, sell advertising, or harvest private data. Your backing directly funds domain hosting, low-latency relay servers, mapping API quotas, and field research.
            </p>
            <div className="pt-3 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                onClick={() => setIsDonationModalOpen(true)}
                className="min-h-[46px] px-6 py-3 rounded-xl bg-white text-neutral-950 text-sm font-medium hover:bg-neutral-200 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <HeartHandshake className="w-4 h-4 text-emerald-600" />
                <span>Support Civic Tech</span>
              </button>
              <Link
                href="/contact"
                className="min-h-[46px] inline-flex items-center justify-center px-5 py-3 rounded-xl border border-white/20 text-white text-sm font-medium hover:bg-white/10 transition-colors"
              >
                Discuss Partnership or Grant
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Render the Donation Modal */}
      <DonationModal
        isOpen={isDonationModalOpen}
        onClose={() => setIsDonationModalOpen(false)}
      />
    </div>
  );
}
