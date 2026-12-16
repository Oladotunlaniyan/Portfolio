"use client";

import { useState } from "react";
import { Github, ExternalLink, ArrowRight, Layers, Cpu, ShieldCheck, CheckCircle2 } from "lucide-react";
import { PROJECTS, Project } from "@/lib/data";

const CATEGORIES = ["All", "Community Platform", "Web3 & P2P", "Full Stack", "Client Work"] as const;

export default function EngineeringPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredProjects = selectedCategory === "All"
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="py-12 sm:py-20 px-6 transition-colors duration-500">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header Section */}
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            <span>Engineering Discipline</span>
            <span aria-hidden="true">·</span>
            <span>Software Architecture</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-neutral-900 dark:text-white">
            Software Engineering &amp; Projects
          </h1>
          <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
            I design and build resilient, accessible web systems. From peer-to-peer decentralized communications to scalable community portals and enterprise web applications, here is a showcase of my technical work.
          </p>

          {/* Civic Tech Sub-Page Spotlight */}
          <div className="pt-2">
            <a
              href="/engineering/civic-tech"
              className="inline-flex items-center gap-3 px-4 py-3 rounded-xl border border-emerald-500/30 bg-emerald-50/50 dark:bg-emerald-950/20 hover:border-emerald-500/60 transition-all text-xs sm:text-sm text-neutral-800 dark:text-neutral-200 group"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0 animate-pulse"></span>
              <span className="font-medium text-emerald-900 dark:text-emerald-300">
                Civic Tech Initiative:
              </span>
              <span className="text-neutral-600 dark:text-neutral-400 font-light">
                Technology for people &amp; public good solutions
              </span>
              <ArrowRight className="w-4 h-4 text-emerald-600 dark:text-emerald-400 group-hover:translate-x-1 transition-transform ml-auto" />
            </a>
          </div>
        </div>

        {/* Technical Principles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8 rounded-2xl border border-neutral-200 dark:border-white/10 bg-neutral-50/60 dark:bg-neutral-900/40">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-lg bg-neutral-200/60 dark:bg-white/10 flex items-center justify-center text-neutral-900 dark:text-white">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-medium text-neutral-900 dark:text-white">
              Performance by Default
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
              Prioritizing minimal bundle sizes, server-rendered components, optimized media delivery, and smooth 60fps animations.
            </p>
          </div>

          <div className="space-y-3">
            <div className="w-10 h-10 rounded-lg bg-neutral-200/60 dark:bg-white/10 flex items-center justify-center text-neutral-900 dark:text-white">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-medium text-neutral-900 dark:text-white">
              Type Safety &amp; Rigor
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
              Full TypeScript coverage, predictable component contracts, and robust state models that scale smoothly over time.
            </p>
          </div>

          <div className="space-y-3">
            <div className="w-10 h-10 rounded-lg bg-neutral-200/60 dark:bg-white/10 flex items-center justify-center text-neutral-900 dark:text-white">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-medium text-neutral-900 dark:text-white">
              Developer-First Design
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
              Treating code ergonomics, documentation, and maintainability as non-negotiable features for team collaboration.
            </p>
          </div>
        </div>

        {/* Category Filter Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 border-t border-neutral-200/80 dark:border-white/10">
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200/60 dark:border-white/10">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 ${
                  selectedCategory === category
                    ? "bg-white dark:bg-white/20 text-neutral-950 dark:text-white shadow-xs"
                    : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="text-xs text-neutral-500 font-mono">
            Showing {filteredProjects.length} of {PROJECTS.length} projects
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {filteredProjects.map((project: Project) => (
            <div
              key={project.id}
              className="group flex flex-col rounded-2xl border border-neutral-200 dark:border-white/10 overflow-hidden bg-white dark:bg-neutral-900/60 hover:shadow-2xl dark:hover:border-white/25 transition-all duration-300"
            >
              {/* Project Image */}
              <div className="relative aspect-video overflow-hidden bg-neutral-100 dark:bg-neutral-800 border-b border-neutral-200 dark:border-white/10">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-xs text-white text-xs font-mono px-3 py-1 rounded-md border border-white/20">
                  {project.category}
                </div>
              </div>

              {/* Project Content */}
              <div className="p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="text-2xl font-light text-neutral-900 dark:text-white">
                      {project.title}
                    </h2>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg text-neutral-500 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-white/10 transition-colors"
                        aria-label={`GitHub repository for ${project.title}`}
                      >
                        <Github className="w-5 h-5" />
                      </a>
                    )}
                  </div>

                  <p className="text-sm text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                    {project.fullDescription}
                  </p>

                  {/* Key Highlights */}
                  <div className="space-y-2 pt-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                      Key Highlights:
                    </span>
                    <ul className="space-y-1.5">
                      {project.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-300 font-light">
                          <CheckCircle2 className="w-3.5 h-3.5 text-neutral-400 shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer with Tech Stack and Action */}
                <div className="pt-6 border-t border-neutral-100 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 font-mono">
                    {project.technologies.map((tech, i) => (
                      <span key={tech}>
                        {tech}
                        {i < project.technologies.length - 1 ? " ·" : ""}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-950 dark:text-white hover:underline underline-offset-4"
                    >
                      <span>Live Site / Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Callout */}
        <div className="p-8 sm:p-12 rounded-2xl border border-neutral-200 dark:border-white/10 bg-neutral-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="text-2xl font-light">Explore more repositories on GitHub</h3>
            <p className="text-sm text-neutral-400 font-light max-w-xl">
              From open-source experiments, developer templates, and hackathon prototypes to production codebases.
            </p>
          </div>
          <a
            href="https://github.com/Oladotunlaniyan"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-white text-neutral-950 text-sm font-medium hover:bg-neutral-200 transition-colors inline-flex items-center gap-2 shrink-0"
          >
            <Github className="w-4 h-4" />
            <span>github.com/Oladotunlaniyan</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
