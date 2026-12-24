import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  COMMUNITIES,
  LIVESTREAMS,
  PROFILE,
  TALKS,
  YOUTUBE_SHORTS,
  YOUTUBE_VIDEOS,
} from "@/lib/data";
import { Play } from "lucide-react";
import HeroAurora from "@/components/hero-aurora";
import WatchCarousel from "@/components/watch-carousel";
import CommunityTimeline from "@/components/community-timeline";

export const metadata: Metadata = {
  title: "Community & Speaking — Laniyan Abdul-Qawi",
  description:
    "Livestreams, YouTube educational sessions, talks, workshops, and developer community leadership across Nigeria and online.",
};

export default function CommunitiesPage() {
  return (
    <div className="bg-[#faf9f6] dark:bg-[#0a0a0a] transition-colors duration-500">
      {/* Hero Section — closely reproduced from adewaleabati.com/talks */}
      <section className="relative isolate overflow-hidden border-b border-neutral-200 dark:border-white/10">
        <HeroAurora />

        <div className="relative z-10 mx-auto max-w-[1080px] px-5 sm:px-6 py-14 md:py-20">
          <header className="animate-fade-up max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500 dark:text-[#8a8a93]">
              Community &amp; Speaking
            </p>

            <h1 className="font-display text-balance text-[clamp(2.4rem,6vw,4rem)] font-bold leading-[0.95] tracking-[-0.02em] text-neutral-950 dark:text-[#fafafa]">
              Talks, Livestreams &amp; Community
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-600 dark:text-[#c4c4cc]">
              Livestreams, YouTube walkthroughs, hands-on workshops, and community engagements focused on teaching software engineering, decentralized protocols, and practical developer education.
            </p>

            <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-6">
              <div>
                <dt className="font-display text-3xl font-bold tracking-tight text-neutral-950 dark:text-[#fafafa] md:text-4xl tabular-nums">
                  40+
                </dt>
                <dd className="mt-1 text-sm text-neutral-500 dark:text-[#8a8a93]">
                  Events &amp; workshops
                </dd>
              </div>

              <div>
                <dt className="font-display text-3xl font-bold tracking-tight text-neutral-950 dark:text-[#fafafa] md:text-4xl tabular-nums">
                  4+
                </dt>
                <dd className="mt-1 text-sm text-neutral-500 dark:text-[#8a8a93]">
                  Years teaching &amp; building
                </dd>
              </div>

              <div>
                <dt className="font-display text-3xl font-bold tracking-tight text-neutral-950 dark:text-[#fafafa] md:text-4xl tabular-nums">
                  10,000+
                </dt>
                <dd className="mt-1 text-sm text-neutral-500 dark:text-[#8a8a93]">
                  Developers reached
                </dd>
              </div>

              <div>
                <dt className="font-display text-3xl font-bold tracking-tight text-neutral-950 dark:text-[#fafafa] md:text-4xl tabular-nums">
                  {YOUTUBE_VIDEOS.length + LIVESTREAMS.length}
                </dt>
                <dd className="mt-1 text-sm text-neutral-500 dark:text-[#8a8a93]">
                  Videos &amp; livestreams
                </dd>
              </div>
            </dl>
          </header>
        </div>
      </section>

      {/* Main Content Container matching reference max-w-[1080px] */}
      <div className="mx-auto max-w-[1080px] px-5 sm:px-6 py-14 md:py-20 space-y-20">
        {/* Watch — 3D Livestream & YouTube Carousel */}
        <section id="livestreams" className="scroll-mt-24">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-neutral-500 dark:text-[#8a8a93]">
              Watch
            </h2>

            <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-500 dark:text-[#8a8a93]">
              <a
                href={PROFILE.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#e54d1d] dark:hover:text-[#ff5c28] transition-colors whitespace-nowrap"
              >
                <span>YouTube (@laniyanabdulqawi)</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <WatchCarousel />

          {/* Short-form Educational & Event Clips */}
          <div className="mt-14 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500 dark:text-[#8a8a93]">
                Shorts from @laniyanabdulqawi
              </h3>
              <a
                href={`${PROFILE.socials.youtube}/shorts`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-neutral-600 dark:text-[#c4c4cc] hover:text-[#e54d1d] dark:hover:text-[#ff5c28] transition-colors whitespace-nowrap"
              >
                <span>All Shorts</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {YOUTUBE_SHORTS.map((short) => (
                <a
                  key={short.id}
                  href={short.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group space-y-2.5"
                >
                  <div className="relative aspect-[9/14] overflow-hidden rounded-xl border border-neutral-200 dark:border-white/10 bg-neutral-950">
                    <img
                      src={short.thumbnail}
                      alt={short.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-black/65 border border-white/25 text-white backdrop-blur-xs transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#e54d1d] dark:group-hover:bg-[#ff5c28]">
                        <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                      </span>
                    </div>
                  </div>
                  <p className="text-xs font-medium leading-snug text-neutral-900 dark:text-[#e4e4e7] group-hover:text-[#e54d1d] dark:group-hover:text-[#ff5c28] transition-colors line-clamp-2">
                    {short.title}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Chronological Timeline — Talks, Workshops, Hackathons & Achievements */}
        <section id="workshops" className="scroll-mt-24 space-y-8">
          <span id="talks" className="scroll-mt-24 sr-only" aria-hidden="true" />
          <span id="achievements" className="scroll-mt-24 sr-only" aria-hidden="true" />

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500 dark:text-[#8a8a93]">
                Timeline · {TALKS.length} featured sessions
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-[#fafafa]">
                Speaking, Workshops &amp; Milestones
              </h2>
            </div>

            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-600 dark:text-[#c4c4cc] hover:text-[#e54d1d] dark:hover:text-[#ff5c28] transition-colors whitespace-nowrap"
            >
              <span>More on LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <CommunityTimeline />
        </section>

        {/* Communities I Steward & Support */}
        <section
          id="communities"
          className="scroll-mt-24 border-t border-neutral-200 dark:border-white/10 pt-16 space-y-10"
        >
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500 dark:text-[#8a8a93]">
              Ecosystems
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-[#fafafa]">
              Communities I Steward &amp; Support
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {COMMUNITIES.map((community) => (
              <article
                key={community.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-white/[0.02] hover:border-neutral-400 dark:hover:border-white/25 transition-colors"
              >
                <div>
                  <div className="relative aspect-video overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                    <img
                      src={community.image}
                      alt={community.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-[#8a8a93]">
                      <span className="font-medium text-[#e54d1d] dark:text-[#ff5c28]">
                        {community.role}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{community.impact}</span>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-neutral-950 dark:text-[#fafafa]">
                      {community.name}
                    </h3>

                    <p className="text-sm leading-relaxed text-neutral-600 dark:text-[#c4c4cc]/80">
                      {community.description}
                    </p>
                  </div>
                </div>

                {community.link && (
                  <div className="px-6 py-4 border-t border-neutral-100 dark:border-white/10 flex justify-end">
                    <a
                      href={community.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-900 dark:text-[#fafafa] hover:text-[#e54d1d] dark:hover:text-[#ff5c28] transition-colors"
                    >
                      <span>Visit community</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Bottom Invite CTA */}
        <section className="border-t border-neutral-200 dark:border-white/10 pt-14 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <h3 className="font-display text-2xl font-semibold tracking-tight text-neutral-950 dark:text-[#fafafa]">
              Organizing an event or livestream?
            </h3>
            <p className="text-sm text-neutral-600 dark:text-[#c4c4cc]/80">
              I&apos;m open to technical talks, hands-on workshops, livestreams, hackathon mentorship, and advising developer communities.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-neutral-950 dark:bg-[#fafafa] px-5 py-2.5 text-xs font-medium text-white dark:text-[#0a0a0a] hover:bg-[#e54d1d] dark:hover:bg-[#ff5c28] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>Invite Me</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </section>
      </div>
    </div>
  );
}
