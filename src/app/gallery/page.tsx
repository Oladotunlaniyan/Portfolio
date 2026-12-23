"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Play,
  X,
  Youtube,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import gallery1 from "@/assets/gallery1.jpg";
import gallery2 from "@/assets/gallery2.png";
import gallery3 from "@/assets/gallery3.jpg";
import gallery5 from "@/assets/gallery5.jpg";
import gallery6 from "@/assets/gallery6.jpg";
import gallery7 from "@/assets/gallery7.png";
import heroImage from "@/assets/hero.jpg";
import tiktokAvatar from "@/assets/tiktok-avatar.jpg";
import { LIVESTREAMS, PROFILE } from "@/lib/data";

type GalleryCategory = "Events & Community" | "Livestreams" | "Work & Portraits";

interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  meta: string;
  category: GalleryCategory;
  src: string;
  aspect: "landscape" | "portrait" | "square";
  externalUrl?: string;
  externalLabel?: string;
  isVideo?: boolean;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "nacoss-techfest-auditorium",
    title: "NACOSS TechFest",
    caption: "Packed auditorium during NACOSS TechFest at the University of Ilorin.",
    meta: "University of Ilorin · 2024",
    category: "Events & Community",
    src: gallery3.src,
    aspect: "landscape",
    externalUrl:
      "https://tribuneonlineng.com/nigerian-computer-science-students-explore-emerging-careers-beyond-software-engineering/",
    externalLabel: "Read Tribune feature",
  },
  {
    id: "hult-prize-unilorin",
    title: "Hult Prize OnCampus",
    caption: "Reviewing notes from the panel table inside the main auditorium at University of Ilorin.",
    meta: "University of Ilorin · 2025",
    category: "Events & Community",
    src: gallery5.src,
    aspect: "landscape",
  },
  {
    id: "arami-community-group",
    title: "Community Meetup at ARAMI",
    caption: "Group photo with builders, designers, and developers after a local meetup in Ilorin.",
    meta: "Ilorin, Nigeria",
    category: "Events & Community",
    src: gallery6.src,
    aspect: "landscape",
  },
  {
    id: "logos-session-ilorin",
    title: "Community Session — Inside the Room",
    caption: "In-person developer gathering and community discussion in Ilorin.",
    meta: "Ilorin, Nigeria · 2025",
    category: "Events & Community",
    src: gallery1.src,
    aspect: "portrait",
  },
  {
    id: "build-with-ai-portrait",
    title: "Build with AI — Portrait",
    caption: "Monochrome studio portrait wearing the Build with AI shirt.",
    meta: "Portrait",
    category: "Work & Portraits",
    src: heroImage.src,
    aspect: "square",
  },
  ...LIVESTREAMS.map((stream) => ({
    id: stream.id,
    title: stream.title,
    caption: stream.description,
    meta: `YouTube Live · ${stream.channel}`,
    category: "Livestreams" as const,
    src: stream.thumbnail,
    aspect: "landscape" as const,
    externalUrl: stream.link,
    externalLabel: "Watch on YouTube",
    isVideo: true,
  })),
  {
    id: "cover-internship-directory",
    title: "Internship Directory in React",
    caption: "Cover artwork for the Hashnode guide on using Google Sheets as a lightweight database.",
    meta: "Hashnode · Dec 2025",
    category: "Work & Portraits",
    src: gallery2.src,
    aspect: "landscape",
    externalUrl:
      "https://devdotun.hashnode.dev/how-i-built-an-internship-directory-using-react-router-and-google-sheets-as-a-database",
    externalLabel: "Read article",
  },
  {
    id: "cover-whisper-board",
    title: "Whisper Board with Waku",
    caption: "Cover artwork for the decentralized messaging tutorial built on Waku.",
    meta: "Dev.to · Nov 2025",
    category: "Work & Portraits",
    src: gallery7.src,
    aspect: "landscape",
    externalUrl:
      "https://dev.to/laniyanabdulqawi/whisper-board-building-a-private-decentralized-messaging-experience-with-waku-2o79",
    externalLabel: "Read article",
  },
];

const FILTERS: Array<"All" | GalleryCategory> = [
  "All",
  "Events & Community",
  "Livestreams",
  "Work & Portraits",
];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState<"All" | GalleryCategory>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleItems =
    activeFilter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const activeItem = selectedIndex !== null ? visibleItems[selectedIndex] : null;

  const goPrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + visibleItems.length) % visibleItems.length;
    });
  }, [visibleItems.length]);

  const goNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % visibleItems.length;
    });
  }, [visibleItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, goPrev, goNext]);

  return (
    <div className="py-12 sm:py-20 px-6 transition-colors duration-500 bg-[#faf9f6] dark:bg-[#0a0a0a] min-h-screen">
      <div className="max-w-7xl mx-auto space-y-14">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
              <span>Gallery</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{GALLERY_ITEMS.length} Moments</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-medium tracking-[-0.03em] text-neutral-950 dark:text-[#f5f0eb]">
              Frames from the room.
            </h1>
            <p className="text-lg sm:text-xl text-neutral-600 dark:text-[#f5f0eb]/65 leading-relaxed">
              Snapshots from campus conferences, community meetups, YouTube livestreams, and published covers. Looking for talks, workshops, and articles? They live under{" "}
              <Link
                href="/communities#workshops"
                className="text-neutral-950 dark:text-[#f5f0eb] underline decoration-[#e54d1d]/60 dark:decoration-[#ff5c28]/70 underline-offset-4 hover:text-[#e54d1d] dark:hover:text-[#ff5c28] transition-colors"
              >
                Community
              </Link>
              .
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-600 dark:text-[#f5f0eb]/70 shrink-0">
            <a
              href={PROFILE.socials.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-neutral-200 dark:border-white/15 bg-white dark:bg-white/5 hover:border-[#e54d1d] dark:hover:border-[#ff5c28] transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="w-3.5 h-3.5"
              >
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.84-.1z" />
              </svg>
              <span>TikTok</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={PROFILE.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-neutral-200 dark:border-white/15 bg-white dark:bg-white/5 hover:border-[#e54d1d] dark:hover:border-[#ff5c28] transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>@dotun.io</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={PROFILE.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-neutral-200 dark:border-white/15 bg-white dark:bg-white/5 hover:border-[#e54d1d] dark:hover:border-[#ff5c28] transition-colors"
            >
              <Youtube className="w-3.5 h-3.5" />
              <span>@laniyanabdulqawi</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-neutral-200/80 dark:border-white/10">
          <div className="flex flex-wrap items-center gap-1.5">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => {
                    setActiveFilter(filter);
                    setSelectedIndex(null);
                  }}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? "bg-neutral-950 text-white dark:bg-[#f5f0eb] dark:text-[#0a0a0a]"
                      : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200/60 dark:hover:bg-white/10 hover:text-neutral-950 dark:hover:text-white"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
          <span className="text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
            {visibleItems.length} {visibleItems.length === 1 ? "item" : "items"}
          </span>
        </div>

        {/* Responsive Masonry Columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {visibleItems.map((item, idx) => (
            <figure
              key={item.id}
              onClick={() => setSelectedIndex(idx)}
              className="group break-inside-avoid cursor-pointer space-y-3"
            >
              <div
                className={`relative overflow-hidden rounded-[14px] border border-neutral-200/80 dark:border-white/10 bg-neutral-100 dark:bg-neutral-900 ${
                  item.aspect === "portrait"
                    ? "aspect-[3/4]"
                    : item.aspect === "square"
                    ? "aspect-square"
                    : "aspect-[16/10]"
                }`}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  referrerPolicy="no-referrer"
                />

                {item.isVideo && (
                  <div className="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition-colors flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-black/70 border border-white/25 backdrop-blur-xs text-white flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                      <Play className="w-5 h-5 fill-white ml-0.5" />
                    </span>
                  </div>
                )}
              </div>

              <figcaption className="px-0.5 space-y-1">
                <div className="flex items-center justify-between gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                  <span className="text-[#e54d1d] dark:text-[#ff5c28] font-medium">
                    {item.category}
                  </span>
                  <span className="truncate">{item.meta}</span>
                </div>
                <h2 className="font-display text-base font-medium text-neutral-950 dark:text-[#f5f0eb] group-hover:text-[#e54d1d] dark:group-hover:text-[#ff5c28] transition-colors">
                  {item.title}
                </h2>
                <p className="text-xs text-neutral-600 dark:text-[#f5f0eb]/60 leading-relaxed line-clamp-2">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* More on TikTok & Instagram */}
        <section className="pt-12 border-t border-neutral-200/80 dark:border-white/10 space-y-6">
          <div className="space-y-1.5">
            <span className="text-xs uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
              Latest Posts &amp; Reels
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-neutral-950 dark:text-[#f5f0eb]">
              Follow @dotun.io
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href={PROFILE.socials.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 rounded-2xl border border-neutral-200/80 dark:border-white/10 bg-white dark:bg-neutral-900/50 hover:border-neutral-400 dark:hover:border-white/25 transition-colors flex items-center justify-between gap-5"
            >
              <div className="flex items-center gap-4 min-w-0">
                <img
                  src={tiktokAvatar.src}
                  alt="TikTok profile photo for @dotun.io"
                  className="w-14 h-14 rounded-full object-cover border border-neutral-200 dark:border-white/15 shrink-0"
                />
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-display text-lg font-medium text-neutral-950 dark:text-[#f5f0eb] truncate">
                      TikTok · @dotun.io
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
                    58 posts · 265 followers · 5,476 likes
                  </p>
                  <p className="text-xs text-neutral-600 dark:text-[#f5f0eb]/65 truncate">
                    I&apos;m ironman — full feed on TikTok
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-[#e54d1d] dark:group-hover:text-[#ff5c28] shrink-0 transition-colors" />
            </a>

            <a
              href={PROFILE.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 rounded-2xl border border-neutral-200/80 dark:border-white/10 bg-white dark:bg-neutral-900/50 hover:border-neutral-400 dark:hover:border-white/25 transition-colors flex items-center justify-between gap-5"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="w-14 h-14 rounded-full bg-neutral-100 dark:bg-white/10 border border-neutral-200 dark:border-white/15 flex items-center justify-center shrink-0 text-neutral-900 dark:text-white">
                  <Instagram className="w-6 h-6" />
                </span>
                <div className="min-w-0 space-y-1">
                  <span className="font-display text-lg font-medium text-neutral-950 dark:text-[#f5f0eb] block truncate">
                    Instagram · @dotun.io
                  </span>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    Photos, events &amp; everyday moments
                  </p>
                  <p className="text-xs text-neutral-600 dark:text-[#f5f0eb]/65 truncate">
                    Browse the full grid on Instagram
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-[#e54d1d] dark:group-hover:text-[#ff5c28] shrink-0 transition-colors" />
            </a>
          </div>
        </section>

        {/* Bottom CTA to Community */}
        <div className="pt-12 border-t border-neutral-200/80 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-neutral-600 dark:text-[#f5f0eb]/65">
            Explore talks, workshops, livestreams, writing, and achievements under Community.
          </p>
          <Link
            href="/communities"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-neutral-950 text-white dark:bg-[#f5f0eb] dark:text-[#0a0a0a] text-xs font-medium hover:bg-[#e54d1d] dark:hover:bg-[#ff5c28] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>Go to Community</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close gallery viewer"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label="Previous image"
              className="hidden sm:flex absolute left-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label="Next image"
              className="hidden sm:flex absolute right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full flex flex-col items-center gap-5"
            >
              <div className="relative max-h-[72vh] w-full flex items-center justify-center">
                <img
                  src={activeItem.src}
                  alt={activeItem.title}
                  className="max-h-[72vh] w-auto max-w-full rounded-xl object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="w-full max-w-3xl text-center space-y-2 text-white">
                <p className="text-xs uppercase tracking-[0.14em] text-[#ff5c28]">
                  {activeItem.category} · {activeItem.meta}
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-medium">
                  {activeItem.title}
                </h2>
                <p className="text-sm text-white/70 leading-relaxed">
                  {activeItem.caption}
                </p>

                <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
                  {activeItem.externalUrl && (
                    <a
                      href={activeItem.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white text-neutral-950 text-xs font-medium hover:bg-[#ff5c28] hover:text-white transition-colors"
                    >
                      <span>{activeItem.externalLabel ?? "Open link"}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <div className="flex sm:hidden items-center gap-3">
                    <button
                      type="button"
                      onClick={goPrev}
                      className="px-3 py-1.5 rounded-lg bg-white/10 text-white text-xs"
                    >
                      Prev
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      className="px-3 py-1.5 rounded-lg bg-white/10 text-white text-xs"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
