import JsonLd from "@/components/json-ld";
import { blogSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import { ArrowUpRight } from "lucide-react";
import BlogCatalog from "@/components/blog-catalog";
import { MaskLine, Reveal } from "@/components/motion-primitives";
import { ARTICLES, PROFILE } from "@/lib/data";

export const metadata = pageMetadata({
  title: "Blog: Essays & Tutorials",
  description:
    "Read technical essays and tutorials by Laniyan Abdul-Qawi on React, JavaScript, Web3, AI, and developer relations, plus press features from Nigeria.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <div className="-mt-16 sm:-mt-20 pt-26 pb-10 sm:pt-40 sm:pb-20 px-5 sm:px-6 transition-colors duration-500 bg-[#faf9f6] dark:bg-[#0a0a0a] min-h-screen">
      <JsonLd data={blogSchema} />
      <div className="max-w-7xl mx-auto space-y-14 sm:space-y-20">
        {/* Header */}
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl space-y-5">
            <Reveal immediate y={16} duration={0.85}>
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
                <span>Blog</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{ARTICLES.length} Articles &amp; Press</span>
              </div>
            </Reveal>
            <h1 className="font-display text-[clamp(2.1rem,8.5vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.03em] text-neutral-950 dark:text-[#f5f0eb] text-balance">
              <MaskLine immediate delay={0.1} duration={1.12}>
                Writing, Essays &amp; Tutorials
              </MaskLine>
            </h1>
            <Reveal immediate y={22} delay={0.22} duration={0.95}>
              <p className="text-base sm:text-xl text-neutral-600 dark:text-[#f5f0eb]/65 leading-relaxed">
                Practical deep dives on frontend engineering, decentralized protocols, developer experience, and lessons from building in public—published across Hashnode, Dev.to, Substack, and press features.
              </p>
            </Reveal>
          </div>

          <Reveal immediate y={18} delay={0.3} duration={0.85} className="shrink-0">
            <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-600 dark:text-[#f5f0eb]/70">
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
          </Reveal>
        </header>

        {/* Published Articles */}
        <section id="articles" aria-labelledby="articles-heading" className="space-y-6">
          <h2 id="articles-heading" className="sr-only">
            Published articles
          </h2>
          <BlogCatalog />
        </section>

        {/* Substack Newsletter */}
        <Reveal y={40} duration={1.0}>
          <section
            id="newsletter"
            className="p-5 sm:p-12 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-900/40"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <p className="text-xs uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
                  Bi-Weekly Newsletter
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-medium text-neutral-950 dark:text-[#f5f0eb] tracking-[-0.025em]">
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
                <div className="w-full max-w-md bg-white dark:bg-neutral-950 rounded-xl p-2 sm:p-3 border border-neutral-200 dark:border-white/10 overflow-hidden">
                  <iframe
                    src="https://laniyanabdulqawi.substack.com/embed"
                    className="w-full h-[340px] sm:h-80 rounded-lg border-0"
                    title="Substack Newsletter Embed"
                  />
                </div>
              </div>
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
