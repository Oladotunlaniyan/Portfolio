import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import BlogCatalog from "@/components/blog-catalog";
import { ARTICLES, PROFILE } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog — Laniyan Abdul-Qawi",
  description:
    "Technical essays, tutorials, and press features published on Hashnode, Dev.to, Substack, and Tribune Online.",
};

export default function BlogPage() {
  return (
    <div className="py-12 sm:py-20 px-6 transition-colors duration-500 bg-[#faf9f6] dark:bg-[#0a0a0a] min-h-screen">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Header */}
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
              <span>Blog</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{ARTICLES.length} Articles &amp; Press</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-medium tracking-[-0.03em] text-neutral-950 dark:text-[#f5f0eb] text-balance">
              Writing, Essays &amp; Tutorials
            </h1>
            <p className="text-lg sm:text-xl text-neutral-600 dark:text-[#f5f0eb]/65 leading-relaxed">
              Practical deep dives on frontend engineering, decentralized protocols, developer experience, and lessons from building in public—published across Hashnode, Dev.to, Substack, and press features.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-600 dark:text-[#f5f0eb]/70 shrink-0">
            <a
              href={PROFILE.socials.hashnode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#e54d1d] dark:hover:text-[#ff5c28] transition-colors whitespace-nowrap"
            >
              <span>Hashnode</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <span aria-hidden="true" className="text-neutral-300 dark:text-white/20">·</span>
            <a
              href={PROFILE.socials.devto}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#e54d1d] dark:hover:text-[#ff5c28] transition-colors whitespace-nowrap"
            >
              <span>Dev.to</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <span aria-hidden="true" className="text-neutral-300 dark:text-white/20">·</span>
            <a
              href={PROFILE.socials.substack}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#e54d1d] dark:hover:text-[#ff5c28] transition-colors whitespace-nowrap"
            >
              <span>Substack</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </header>

        {/* Published Articles */}
        <section id="articles" aria-labelledby="articles-heading" className="space-y-6">
          <h2 id="articles-heading" className="sr-only">
            Published articles
          </h2>
          <BlogCatalog />
        </section>

        {/* Substack Newsletter */}
        <section
          id="newsletter"
          className="p-8 sm:p-12 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-900/40"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
                Bi-Weekly Newsletter
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-neutral-950 dark:text-[#f5f0eb] tracking-[-0.025em]">
                Subscribe on Substack
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-[#f5f0eb]/65 leading-relaxed">
                I write about web performance, decentralized protocols, technical tutorials, and developer advocacy in practice. Get new issues straight in your inbox.
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                <span>Free forever</span>
                <span aria-hidden="true">·</span>
                <span>No spam</span>
                <span aria-hidden="true">·</span>
                <span>Unsubscribe anytime</span>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="w-full max-w-md bg-white dark:bg-neutral-950 rounded-xl p-3 border border-neutral-200 dark:border-white/10">
                <iframe
                  src="https://laniyanabdulqawi.substack.com/embed"
                  className="w-full h-80 rounded-lg border-0"
                  title="Substack Newsletter Embed"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
