"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Calendar, MapPin, Users } from "lucide-react";
import { COMMUNITY_ACHIEVEMENTS, TALKS } from "@/lib/data";

type FilterKind = "All" | "Talks & Workshops" | "Milestones & Organizing";

interface TimelineEntry {
  id: string;
  kind: "Talks & Workshops" | "Milestones & Organizing";
  categoryLabel: string;
  yearGroup: string;
  dateLabel: string;
  title: string;
  organization: string;
  location?: string;
  audience?: string;
  description: string;
  link?: string;
  linkLabel: string;
}

function getYearGroup(raw: string): string {
  const matches = raw.match(/\b(20\d{2})\b/g);
  if (!matches || matches.length === 0) return "Earlier";
  return matches[matches.length - 1];
}

function buildEntries(): TimelineEntry[] {
  const talkEntries: TimelineEntry[] = TALKS.map((talk) => ({
    id: `talk-${talk.id}`,
    kind: "Talks & Workshops",
    categoryLabel: talk.type,
    yearGroup: getYearGroup(talk.year),
    dateLabel: talk.year,
    title: talk.title,
    organization: talk.venue,
    location: talk.location,
    audience: talk.audience,
    description: talk.description,
    link: talk.link,
    linkLabel: "Event details",
  }));

  const milestoneEntries: TimelineEntry[] = COMMUNITY_ACHIEVEMENTS.map((item) => ({
    id: `milestone-${item.id}`,
    kind: "Milestones & Organizing",
    categoryLabel: "Milestone",
    yearGroup: getYearGroup(item.year),
    dateLabel: item.year,
    title: item.title,
    organization: item.organization,
    description: item.detail,
    link: item.link,
    linkLabel: item.linkLabel ?? "View",
  }));

  return [...milestoneEntries, ...talkEntries];
}

const FILTERS: FilterKind[] = [
  "All",
  "Talks & Workshops",
  "Milestones & Organizing",
];

export default function CommunityTimeline() {
  const [activeFilter, setActiveFilter] = useState<FilterKind>("All");
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  const allEntries = useMemo(() => buildEntries(), []);

  const visibleEntries = useMemo(
    () =>
      activeFilter === "All"
        ? allEntries
        : allEntries.filter((entry) => entry.kind === activeFilter),
    [allEntries, activeFilter]
  );

  const groupedByYear = useMemo(() => {
    const groups = new Map<string, TimelineEntry[]>();
    for (const entry of visibleEntries) {
      const list = groups.get(entry.yearGroup) ?? [];
      list.push(entry);
      groups.set(entry.yearGroup, list);
    }
    return [...groups.entries()].sort((a, b) => Number(b[0]) - Number(a[0]));
  }, [visibleEntries]);

  useEffect(() => {
    const updateProgress = () => {
      const el = timelineRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const start = viewportH * 0.72;
      const total = Math.max(rect.height, 1);
      const passed = start - rect.top;
      const clamped = Math.max(0, Math.min(1, passed / total));
      setProgress(clamped * 100);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [activeFilter]);

  return (
    <div className="space-y-10">
      {/* Filter Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-200/80 dark:border-white/10">
        <div
          className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mx-5 px-5 sm:mx-0 sm:px-0 pb-1 sm:pb-0"
          role="tablist"
          aria-label="Filter community timeline"
        >
          {FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(filter)}
                className={`min-h-[40px] px-3.5 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? "bg-neutral-950 text-white dark:bg-[#fafafa] dark:text-[#0a0a0a]"
                    : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200/60 dark:hover:bg-white/10 hover:text-neutral-950 dark:hover:text-white"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <span className="text-xs text-neutral-500 dark:text-[#8a8a93] tabular-nums">
          {visibleEntries.length} {visibleEntries.length === 1 ? "entry" : "entries"}
        </span>
      </div>

      {/* Scroll-linked Vertical Timeline (Ace's Talks layout) */}
      <div ref={timelineRef} className="relative">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 top-2 left-[7px] md:left-[9px] w-px bg-neutral-200 dark:bg-white/12"
        />
        <span
          aria-hidden="true"
          style={{ height: `${progress}%` }}
          className="pointer-events-none absolute top-2 left-[7px] md:left-[9px] w-px bg-[#e54d1d] dark:bg-[#ff5c28] transition-[height] duration-150 ease-out"
        />

        {groupedByYear.map(([year, entries]) => (
          <div key={year} className="mb-6 last:mb-0">
            <div className="relative mb-6 sm:mb-7 flex items-baseline gap-3 sm:gap-4 pl-8 md:pl-16">
              <span
                aria-hidden="true"
                className="absolute top-2 left-[7px] md:left-[9px] h-4 w-4 -translate-x-1/2 rounded-full border-2 border-[#e54d1d] dark:border-[#ff5c28] bg-[#faf9f6] dark:bg-[#0a0a0a]"
              />
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-[#fafafa] md:text-4xl tabular-nums">
                {year}
              </h2>
              <span className="text-sm text-neutral-500 dark:text-[#8a8a93] tabular-nums">
                {entries.length} {entries.length === 1 ? "entry" : "entries"}
              </span>
            </div>

            {entries.map((entry) => (
              <article
                key={entry.id}
                className="group relative pb-6 sm:pb-7 pl-8 md:pl-16"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-[22px] sm:top-[26px] left-[7px] md:left-[9px] h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-neutral-300 dark:bg-white/25 ring-4 ring-[#faf9f6] dark:ring-[#0a0a0a] transition-colors group-hover:bg-[#e54d1d] dark:group-hover:bg-[#ff5c28]"
                />

                <div className="rounded-2xl border border-transparent hover:border-neutral-200 dark:hover:border-white/15 p-3.5 sm:p-5 transition-all duration-300 hover:bg-white/80 dark:hover:bg-white/[0.03]">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-500 dark:text-[#8a8a93] mb-1.5">
                    <span className="font-medium text-[#e54d1d] dark:text-[#ff5c28]">
                      {entry.categoryLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{entry.dateLabel}</span>
                  </div>

                  {entry.link ? (
                    <a
                      href={entry.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block no-underline"
                    >
                      <h3 className="font-display text-lg font-semibold text-neutral-950 dark:text-[#fafafa] transition-colors group-hover:text-[#e54d1d] dark:group-hover:text-[#ff5c28] md:text-xl">
                        {entry.title}
                      </h3>
                    </a>
                  ) : (
                    <h3 className="font-display text-lg font-semibold text-neutral-950 dark:text-[#fafafa] md:text-xl">
                      {entry.title}
                    </h3>
                  )}

                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-neutral-500 dark:text-[#8a8a93]">
                    <span className="font-medium text-neutral-700 dark:text-[#c4c4cc]">
                      {entry.organization}
                    </span>
                    {entry.location && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        <span>{entry.location}</span>
                      </span>
                    )}
                    {entry.audience && (
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 shrink-0" />
                        <span>{entry.audience}</span>
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <Calendar className="h-3.5 w-3.5 shrink-0" />
                      <span>{entry.dateLabel}</span>
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-[#c4c4cc]/80 max-w-3xl">
                    {entry.description}
                  </p>

                  {entry.link && (
                    <div className="mt-4">
                      <a
                        href={entry.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-neutral-800 dark:text-[#e4e4e7] hover:text-[#e54d1d] dark:hover:text-[#ff5c28] transition-colors"
                      >
                        <span>{entry.linkLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
