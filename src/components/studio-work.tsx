"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink, Github, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import {
  STUDIO_CATEGORY_LABELS,
  STUDIO_PROJECTS,
  StudioProject,
} from "@/lib/studio-data";

export default function StudioWork() {
  const [selected, setSelected] = useState<StudioProject | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <div className="bg-[#faf9f6] dark:bg-[#0e0e0e] text-[#111111] dark:text-[#ece7df] transition-colors duration-500">
      {/* Work Section matching imamabubakar.com/work */}
      <section
        id="work"
        className="border-t border-neutral-200/80 dark:border-white/10 pt-12 sm:pt-24 pb-16 sm:pb-28 px-5 sm:px-6"
      >
        <div className="max-w-7xl mx-auto">
          {/* Signature 2-column borderless .work-grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-7 gap-y-12 sm:gap-y-16">
            {STUDIO_PROJECTS.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 38 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.92,
                  delay: (idx % 2) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group"
              >
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e54d1d] rounded-[18px]"
                >
                  <div className="relative aspect-[16/10] w-full rounded-[18px] overflow-hidden border border-neutral-200/80 dark:border-white/10 bg-neutral-100 dark:bg-neutral-900">
                    <Image
                      src={project.image}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      alt={`${project.title} live application preview`}
                      loading={idx < 4 ? "eager" : "lazy"}
                      className="w-full h-full object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      referrerPolicy="no-referrer"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                  </div>

                  <div className="flex items-start justify-between gap-4 pt-5">
                    <div className="min-w-0">
                      <h2 className="font-display font-semibold text-2xl sm:text-[1.85rem] leading-[1.08] tracking-[-0.03em] text-neutral-950 dark:text-[#f5f0eb] group-hover:text-[#e54d1d] dark:group-hover:text-[#ff5c28] transition-colors">
                        {project.title}
                      </h2>
                      <p className="mt-2 text-[15px] leading-relaxed text-neutral-600 dark:text-[#ece7df]/65 line-clamp-2 max-w-[48ch]">
                        {project.description}
                      </p>
                      <p className="mt-3 text-xs text-neutral-500 dark:text-[#ece7df]/45 tabular-nums">
                        {project.domainLabel ? `${project.domainLabel} · ` : ""}
                        {STUDIO_CATEGORY_LABELS[project.section]}
                        {project.collaborative ? " · Team build" : ""} · {project.year}
                      </p>
                    </div>

                    {/* Circular arrow affordance echoing imamabubakar.com/work */}
                    <span
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 w-10 h-10 rounded-full border border-neutral-300 dark:border-white/15 flex items-center justify-center text-neutral-800 dark:text-[#f5f0eb] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-[#e54d1d] dark:group-hover:bg-[#ff5c28] group-hover:border-[#e54d1d] dark:group-hover:border-[#ff5c28] group-hover:text-white group-hover:-rotate-45"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Quiet "More work" band matching reference rhythm */}
      <section className="px-5 sm:px-6 py-16 sm:py-28 border-t border-neutral-200/80 dark:border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs uppercase tracking-[0.14em] text-neutral-500 dark:text-[#ece7df]/50">
              More on GitHub
            </p>
            <h2 className="font-display font-semibold tracking-[-0.035em] leading-[1.04] text-3xl sm:text-4xl md:text-5xl text-neutral-950 dark:text-[#f5f0eb] text-balance">
              Experiments, templates, and ongoing builds live in the open.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6 shrink-0">
            <a
              href="https://github.com/Oladotunlaniyan"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm font-medium text-neutral-950 dark:text-[#f5f0eb] border-b border-neutral-950 dark:border-[#f5f0eb] pb-1 hover:text-[#e54d1d] dark:hover:text-[#ff5c28] hover:border-[#e54d1d] dark:hover:border-[#ff5c28] transition-colors whitespace-nowrap"
            >
              <span>See GitHub profile</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-neutral-950 dark:bg-[#f5f0eb] text-white dark:text-[#0e0e0e] text-sm font-medium hover:bg-[#e54d1d] dark:hover:bg-[#ff5c28] dark:hover:text-white transition-colors whitespace-nowrap"
            >
              <span>Build something</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Case-study slide-over drawer */}
      <AnimatePresence>
        {selected && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="outpost-case-title"
            className="fixed inset-0 z-50 flex justify-end"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setSelected(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-2xl h-full overflow-y-auto bg-[#faf9f6] dark:bg-[#111111] text-[#111111] dark:text-[#ece7df] border-l border-neutral-200 dark:border-white/10 shadow-2xl"
            >
              {/* Drawer top bar */}
              <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-4 sm:px-6 py-3 sm:py-4 bg-[#faf9f6]/95 dark:bg-[#111111]/95 backdrop-blur-md border-b border-neutral-200/80 dark:border-white/10">
                <p className="text-xs text-neutral-500 dark:text-[#ece7df]/55 tabular-nums truncate">
                  {selected.domainLabel ? `${selected.domainLabel} · ` : ""}
                  {STUDIO_CATEGORY_LABELS[selected.section]}
                  {selected.collaborative ? " · Team build" : ""} · {selected.year}
                </p>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close project details"
                  className="min-w-11 min-h-11 shrink-0 flex items-center justify-center rounded-lg text-neutral-600 dark:text-[#ece7df]/70 hover:bg-neutral-200/70 dark:hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Authentic application screenshot */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-200 dark:bg-neutral-900 border-b border-neutral-200/80 dark:border-white/10">
                <Image
                  src={selected.image}
                  fill
                  sizes="(min-width: 768px) 768px, 100vw"
                  alt={`${selected.title} live application preview`}
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-6 sm:p-10 space-y-8">
                <div className="space-y-3">
                  <p className="text-xs uppercase tracking-[0.14em] text-[#e54d1d] dark:text-[#ff5c28] font-medium">
                    {selected.subtitle}
                  </p>
                  <h3
                    id="outpost-case-title"
                    className="font-display font-bold tracking-[-0.035em] text-3xl sm:text-4xl text-neutral-950 dark:text-[#f5f0eb]"
                  >
                    {selected.title}
                  </h3>
                  <p className="text-base leading-relaxed text-neutral-700 dark:text-[#ece7df]/75">
                    {selected.description}
                  </p>
                </div>

                {/* Facts strip echoing case study hierarchy */}
                <dl className="grid grid-cols-1 sm:grid-cols-3 gap-5 py-5 border-y border-neutral-200/80 dark:border-white/10 text-xs">
                  <div>
                    <dt className="text-neutral-500 dark:text-[#ece7df]/45 uppercase tracking-[0.1em] mb-1">
                      Area
                    </dt>
                    <dd className="font-medium text-neutral-950 dark:text-[#f5f0eb]">
                      {STUDIO_CATEGORY_LABELS[selected.section]}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-neutral-500 dark:text-[#ece7df]/45 uppercase tracking-[0.1em] mb-1">
                      {selected.collaborative ? "Collaboration" : "Status"}
                    </dt>
                    <dd className="font-medium text-neutral-950 dark:text-[#f5f0eb]">
                      {selected.collaborative
                        ? selected.teamNote ?? "Team build"
                        : selected.status}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-neutral-500 dark:text-[#ece7df]/45 uppercase tracking-[0.1em] mb-1">
                      Year
                    </dt>
                    <dd className="font-medium text-neutral-950 dark:text-[#f5f0eb] tabular-nums">
                      {selected.year}
                    </dd>
                  </div>
                </dl>

                <div className="space-y-6 text-sm leading-relaxed">
                  <div className="space-y-1.5">
                    <h4 className="text-xs uppercase tracking-[0.12em] font-semibold text-neutral-950 dark:text-[#f5f0eb]">
                      The Problem
                    </h4>
                    <p className="text-neutral-600 dark:text-[#ece7df]/70">
                      {selected.problem}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="text-xs uppercase tracking-[0.12em] font-semibold text-neutral-950 dark:text-[#f5f0eb]">
                      Purpose
                    </h4>
                    <p className="text-neutral-600 dark:text-[#ece7df]/70">
                      {selected.purpose}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="text-xs uppercase tracking-[0.12em] font-semibold text-neutral-950 dark:text-[#f5f0eb]">
                      {selected.collaborative ? "What We Built" : "What I Built"}
                    </h4>
                    <p className="text-neutral-600 dark:text-[#ece7df]/70">
                      {selected.outcome}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="text-xs uppercase tracking-[0.12em] font-semibold text-neutral-950 dark:text-[#f5f0eb]">
                      Technologies
                    </h4>
                    <p className="text-neutral-700 dark:text-[#ece7df]/80 font-medium">
                      {selected.technologies.join(" · ")}
                    </p>
                  </div>
                </div>

                {/* Drawer actions */}
                <div className="pt-6 border-t border-neutral-200/80 dark:border-white/10 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                  {selected.liveUrl && (
                    <a
                      href={selected.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-neutral-950 dark:bg-[#f5f0eb] text-white dark:text-[#0e0e0e] text-sm font-medium hover:bg-[#e54d1d] dark:hover:bg-[#ff5c28] dark:hover:text-white transition-colors"
                    >
                      <span>Visit live site</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}

                  {selected.githubUrl && (
                    <a
                      href={selected.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-neutral-300 dark:border-white/15 text-sm font-medium text-neutral-900 dark:text-[#f5f0eb] hover:border-neutral-950 dark:hover:border-white/40 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>View on GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
