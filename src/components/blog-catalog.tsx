"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ARTICLES, type Article } from "@/lib/data";
import { POWER3_OUT } from "@/components/motion-primitives";

type PlatformFilter = "All" | "Hashnode" | "Dev.to" | "Tribune Online";

const PLATFORM_FILTERS: PlatformFilter[] = [
  "All",
  "Hashnode",
  "Dev.to",
  "Tribune Online",
];

export default function BlogCatalog() {
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformFilter>("All");
  const reduced = useReducedMotion();

  const filteredArticles =
    selectedPlatform === "All"
      ? ARTICLES
      : ARTICLES.filter((article) => article.platform === selectedPlatform);

  return (
    <div className="space-y-8">
      {/* Filter Controls with spring active pill */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-200/80 dark:border-white/10">
        <div
          className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 isolate overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mx-5 px-5 sm:mx-0 sm:px-0 pb-1 sm:pb-0"
          role="tablist"
          aria-label="Filter articles by publication"
        >
          {PLATFORM_FILTERS.map((platform) => {
            const active = selectedPlatform === platform;
            const count =
              platform === "All"
                ? ARTICLES.length
                : ARTICLES.filter((a) => a.platform === platform).length;
            return (
              <button
                key={platform}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedPlatform(platform)}
                className={`relative min-h-[40px] px-3.5 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? "text-white dark:text-[#0a0a0a]"
                    : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200/60 dark:hover:bg-white/10 hover:text-neutral-950 dark:hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="blog-filter-pill"
                    transition={{ type: "spring", stiffness: 220, damping: 26, mass: 0.8 }}
                    className="absolute inset-0 z-0 rounded-lg bg-neutral-950 dark:bg-[#f5f0eb]"
                  />
                )}
                <span className="relative z-10">
                  {platform} ({count})
                </span>
              </button>
            );
          })}
        </div>

        <span className="text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
          Showing {filteredArticles.length} of {ARTICLES.length} posts
        </span>
      </div>

      {/* Animated Article Grid */}
      <motion.div
        layout={!reduced}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10"
      >
        <AnimatePresence mode="popLayout">
          {filteredArticles.map((article: Article, idx) => (
            <motion.a
              key={article.id}
              layout={!reduced}
              href={article.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={reduced ? false : { opacity: 0, y: 28 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, scale: 0.96 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.72,
                delay: reduced ? 0 : Math.min((idx % 6) * 0.06, 0.3),
                ease: POWER3_OUT,
              }}
              className="group flex flex-col justify-between"
            >
              <div className="space-y-3.5">
                <div className="relative aspect-[16/10] w-full rounded-[14px] overflow-hidden border border-neutral-200/80 dark:border-white/10 bg-neutral-100 dark:bg-neutral-900">
                  <Image
                    src={article.image}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    alt={article.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
                    <span className="text-[#e54d1d] dark:text-[#ff5c28] font-medium">
                      {article.platform}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                    {article.reads && article.reads !== article.platform && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{article.reads}</span>
                      </>
                    )}
                  </div>

                  <h3 className="font-display text-lg font-medium leading-snug text-neutral-950 dark:text-[#f5f0eb] group-hover:text-[#e54d1d] dark:group-hover:text-[#ff5c28] transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-sm text-neutral-600 dark:text-[#f5f0eb]/65 line-clamp-2 leading-relaxed">
                    {article.summary}
                  </p>
                </div>
              </div>

              <div className="pt-3 mt-3 border-t border-neutral-200/70 dark:border-white/10 flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
                <span>{article.tags.slice(0, 2).join(" · ")}</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e54d1d] dark:group-hover:text-[#ff5c28]" />
              </div>
            </motion.a>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
