import { ArrowUpRight, Newspaper, ArrowRight, ExternalLink } from "lucide-react";
import { ARTICLES, TALKS, PROFILE } from "@/lib/data";

export default function WritingPage() {
  return (
    <div className="py-12 sm:py-20 px-6 transition-colors duration-500">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Header */}
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            <span>Publications &amp; Talks</span>
            <span aria-hidden="true">·</span>
            <span>Technical Content</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-neutral-900 dark:text-white">
            Writing, Speaking &amp; Content
          </h1>
          <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
            I believe that if you truly understand an engineering concept, you can explain it clearly to anyone. Here is a collection of my published technical essays, conference keynotes, and bi-weekly newsletter issues.
          </p>
        </div>

        {/* Substack Newsletter Feature Banner */}
        <div id="newsletter" className="p-8 sm:p-12 rounded-3xl border border-neutral-200 dark:border-white/10 bg-linear-to-br from-neutral-50 via-white to-purple-50/30 dark:from-neutral-900 dark:via-neutral-900/60 dark:to-neutral-950">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
                <Newspaper className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <span>Bi-Weekly Technical Newsletter</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-light text-neutral-900 dark:text-white tracking-tight">
                Subscribe to My Substack
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 font-light leading-relaxed">
                I spend my time dissecting web performance, exploring decentralized protocols, creating tutorials, and speaking with developer communities. If you&apos;re curious about developer advocacy and software engineering in practice, subscribe below.
              </p>
              <div className="flex items-center gap-4 text-xs font-mono text-neutral-500">
                <span>Free forever</span>
                <span aria-hidden="true">·</span>
                <span>No spam</span>
                <span aria-hidden="true">·</span>
                <span>Direct in your inbox</span>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              <div className="w-full max-w-md bg-white dark:bg-neutral-950 rounded-2xl p-4 border border-neutral-200 dark:border-white/10 shadow-lg">
                <iframe
                  src="https://laniyanabdulqawi.substack.com/embed"
                  className="w-full h-80 rounded-xl border-0"
                  title="Substack Newsletter Embed"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Featured Technical Articles */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest font-mono text-neutral-500 dark:text-neutral-400">
                Deep Dives &amp; Tutorials
              </span>
              <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 dark:text-white">
                Published Technical Articles
              </h2>
            </div>
            <div className="flex items-center gap-3 text-xs font-mono text-neutral-500">
              <a href="https://devdotun.hashnode.dev" target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1">
                <span>Hashnode</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <span aria-hidden="true">·</span>
              <a href="https://dev.to/laniyanabdulqawi" target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1">
                <span>Dev.to</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ARTICLES.map((article) => (
              <a
                key={article.id}
                href={article.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-2xl border border-neutral-200 dark:border-white/10 overflow-hidden bg-white dark:bg-neutral-900/50 hover:shadow-xl dark:hover:border-white/20 transition-all duration-300"
              >
                <div className="relative aspect-video overflow-hidden bg-neutral-100 dark:bg-neutral-800 border-b border-neutral-200 dark:border-white/10">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-black/75 backdrop-blur-xs text-white text-[11px] font-mono px-2.5 py-0.5 rounded border border-white/20">
                    {article.platform}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-neutral-400 font-mono">
                      <span>{article.date}</span>
                      <span>{article.reads}</span>
                    </div>

                    <h3 className="text-lg font-medium text-neutral-900 dark:text-white leading-snug group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                      {article.title}
                    </h3>

                    <p className="text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed line-clamp-3">
                      {article.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-100 dark:border-white/10 flex items-center justify-between text-xs">
                    <div className="flex flex-wrap gap-1.5 text-neutral-500 font-mono">
                      {article.tags.slice(0, 2).map((t, i) => (
                        <span key={t}>
                          {t}
                          {i < 1 ? " ·" : ""}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 font-medium text-neutral-900 dark:text-white group-hover:translate-x-0.5 transition-transform">
                      Read article <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Selected Speaking Engagements */}
        <div className="space-y-8">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest font-mono text-neutral-500 dark:text-neutral-400">
              Keynotes &amp; Stage Talks
            </span>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 dark:text-white">
              Selected Talks &amp; Sessions
            </h2>
          </div>

          <div className="divide-y divide-neutral-200 dark:divide-white/10 border-y border-neutral-200 dark:border-white/10">
            {TALKS.map((talk) => (
              <div
                key={talk.id}
                className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 group"
              >
                <div className="space-y-1.5 md:w-3/5">
                  <div className="flex items-center gap-3 text-xs text-neutral-400 font-mono">
                    <span className="text-neutral-900 dark:text-white font-medium">{talk.type}</span>
                    <span aria-hidden="true">·</span>
                    <span>{talk.venue}</span>
                    <span aria-hidden="true">·</span>
                    <span>{talk.year}</span>
                  </div>
                  <h3 className="text-xl font-light text-neutral-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    {talk.title}
                  </h3>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 font-light max-w-2xl">
                    {talk.description}
                  </p>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-6 text-xs font-mono text-neutral-500 shrink-0">
                  <span>{talk.audience}</span>
                  <a
                    href={talk.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg border border-neutral-200 dark:border-white/10 hover:border-neutral-400 text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Video Tutorial Hub Callout */}
        <div className="p-8 sm:p-10 rounded-2xl border border-neutral-200 dark:border-white/10 bg-neutral-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-2xl font-light">Prefer Video &amp; Visual Tutorials?</h3>
            <p className="text-xs text-neutral-400 font-light">
              Watch step-by-step code tutorials, setup walkthroughs, and conference sessions on my YouTube channel.
            </p>
          </div>
          <a
            href={PROFILE.socials.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-white text-neutral-900 text-xs font-medium hover:bg-neutral-200 transition-colors inline-flex items-center gap-2 shrink-0"
          >
            <span>Watch on YouTube</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
