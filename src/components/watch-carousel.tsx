"use client";

import Image from "next/image";
import { useState, useRef } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { LIVESTREAMS, PROFILE, YOUTUBE_VIDEOS } from "@/lib/data";

interface WatchItem {
  id: string;
  title: string;
  channel: string;
  format: string;
  thumbnail: string;
  link: string;
}

const WATCH_ITEMS: WatchItem[] = [
  ...YOUTUBE_VIDEOS.map((video) => ({
    id: video.id,
    title: video.title,
    channel: video.channel,
    format: "YouTube Video",
    thumbnail: video.thumbnail,
    link: video.link,
  })),
  ...LIVESTREAMS.map((stream) => ({
    id: stream.id,
    title: stream.title,
    channel: stream.channel,
    format: stream.format,
    thumbnail: stream.thumbnail,
    link: stream.link,
  })),
];

function extractYoutubeId(url: string): string | null {
  const liveMatch = url.match(/youtube\.com\/live\/([a-zA-Z0-9_-]+)/);
  if (liveMatch) return liveMatch[1];
  const watchMatch = url.match(/[?&]v=([a-zA-Z0-9_-]+)/);
  if (watchMatch) return watchMatch[1];
  const shortMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
  if (shortMatch) return shortMatch[1];
  return null;
}

export default function WatchCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartXRef = useRef<number | null>(null);
  const total = WATCH_ITEMS.length;

  const goTo = (index: number) => {
    const next = ((index % total) + total) % total;
    setActiveIndex(next);
    setPlayingId(null);
  };

  const goPrev = () => goTo(activeIndex - 1);
  const goNext = () => goTo(activeIndex + 1);

  const getRelativePosition = (index: number): number => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("iframe, button")) return;
    dragStartXRef.current = e.clientX;
    setIsDragging(true);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    const delta = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    setIsDragging(false);
    if (delta > 50) goPrev();
    else if (delta < -50) goNext();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft") goPrev();
    if (e.key === "ArrowRight") goNext();
  };

  const activeItem = WATCH_ITEMS[activeIndex];
  const progressPercent = ((activeIndex + 1) / total) * 100;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="YouTube videos and livestreams"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="outline-none focus-visible:ring-2 focus-visible:ring-[#e54d1d] dark:focus-visible:ring-[#ff5c28] rounded-2xl"
    >
      {/* 3D Perspective Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          dragStartXRef.current = null;
          setIsDragging(false);
        }}
        className={`relative h-[13.5rem] min-[400px]:h-[14.5rem] sm:h-[22rem] md:h-[26rem] lg:h-[30rem] overflow-hidden [perspective:1500px] select-none touch-pan-y ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {/* Subtle floor shadow matching reference */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[8%] left-[16%] right-[16%] h-[16%] rounded-full bg-[radial-gradient(ellipse,rgba(10,10,10,0.12),transparent_70%)] dark:bg-[radial-gradient(ellipse,rgba(0,0,0,0.45),transparent_70%)] blur-xl"
        />

        {WATCH_ITEMS.map((item, index) => {
          const pos = getRelativePosition(index);
          const isActive = pos === 0;
          const isPlaying = isActive && playingId === item.id;
          const videoId = extractYoutubeId(item.link);

          let positionClasses =
            "opacity-0 pointer-events-none z-0 [transform:translate3d(-50%,5rem,0)_scale(0.5)]";
          if (pos === 0) {
            positionClasses =
              "opacity-100 z-30 shadow-[0_28px_70px_-34px_rgba(10,10,10,0.45)] [transform:translate3d(-50%,0,0)_scale(1)_rotateY(0deg)]";
          } else if (pos === -1) {
            positionClasses =
              "hidden sm:block opacity-95 z-20 saturate-[0.82] cursor-pointer [transform:translate3d(calc(-50%-clamp(12rem,31vw,22rem)),2.75rem,0)_scale(0.78)_rotateY(13deg)]";
          } else if (pos === 1) {
            positionClasses =
              "hidden sm:block opacity-95 z-20 saturate-[0.82] cursor-pointer [transform:translate3d(calc(-50%+clamp(12rem,31vw,22rem)),2.75rem,0)_scale(0.78)_rotateY(-13deg)]";
          } else if (pos === -2) {
            positionClasses =
              "hidden md:block opacity-70 z-10 saturate-[0.6] cursor-pointer [transform:translate3d(calc(-50%-clamp(22rem,50vw,36rem)),5rem,0)_scale(0.58)_rotateY(20deg)]";
          } else if (pos === 2) {
            positionClasses =
              "hidden md:block opacity-70 z-10 saturate-[0.6] cursor-pointer [transform:translate3d(calc(-50%+clamp(22rem,50vw,36rem)),5rem,0)_scale(0.58)_rotateY(-20deg)]";
          }

          return (
            <div
              key={item.id}
              onClick={() => {
                if (!isActive) goTo(index);
              }}
              className={`absolute left-1/2 top-2 sm:top-4 aspect-video w-full sm:w-[clamp(22rem,62vw,38rem)] md:w-[clamp(18rem,48vw,38rem)] overflow-hidden rounded-[clamp(0.875rem,1.8vw,1.35rem)] border border-neutral-200 dark:border-white/15 bg-neutral-950 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] [transform-style:preserve-3d] ${positionClasses}`}
            >
              {isPlaying && videoId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
                  title={item.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0 bg-black"
                />
              ) : (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (isActive) setPlayingId(item.id);
                    else goTo(index);
                  }}
                  aria-label={
                    isActive ? `Play ${item.title}` : `Focus ${item.title}`
                  }
                  className="group relative block h-full w-full overflow-hidden border-0 bg-transparent p-0 text-left cursor-pointer"
                >
                  <Image
                    src={item.thumbnail}
                    fill
                    sizes="(min-width: 1024px) 800px, 90vw"
                    alt={item.title}
                    draggable={false}
                    className="h-full w-full object-cover pointer-events-none"
                    referrerPolicy="no-referrer"
                  />
                  {!isActive && (
                    <div className="pointer-events-none absolute inset-0 bg-black/20" />
                  )}
                  {isActive && (
                    <span className="absolute left-1/2 top-1/2 grid aspect-square w-[clamp(3.4rem,6vw,4.6rem)] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/55 bg-[#faf9f6]/92 dark:bg-[#0a0a0a]/88 text-neutral-950 dark:text-white shadow-[0_12px_36px_rgba(9,9,11,0.28)] backdrop-blur-md transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-108 group-hover:bg-[#e54d1d] group-hover:border-[#e54d1d] group-hover:text-white dark:group-hover:bg-[#ff5c28] dark:group-hover:border-[#ff5c28]">
                      <Play className="ml-[5%] w-[38%] fill-current" />
                    </span>
                  )}
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Details + Controls Row */}
      <div className="relative z-30 mx-auto mt-2 sm:-mt-6 grid w-full max-w-5xl grid-cols-1 gap-x-10 gap-y-4 sm:gap-y-5 md:grid-cols-[minmax(0,1fr)_auto]">
        <div className="min-w-0">
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500 dark:text-[#8a8a93]">
            {activeItem.format} · {activeItem.channel}
          </p>
          <h3 className="font-display text-[clamp(1rem,2vw,1.35rem)] font-medium leading-snug text-neutral-950 dark:text-[#fafafa] line-clamp-2">
            {activeItem.title}
          </h3>
        </div>

        <div className="flex flex-wrap items-center justify-between sm:justify-start gap-3 md:justify-end">
          <span className="font-mono text-sm tracking-tight text-neutral-950 dark:text-[#fafafa] tabular-nums whitespace-nowrap">
            {String(activeIndex + 1).padStart(2, "0")}{" "}
            <span className="text-neutral-400 dark:text-[#8a8a93]">
              / {String(total).padStart(2, "0")}
            </span>
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous video"
              className="grid h-11 w-11 place-items-center rounded-full border border-neutral-200 dark:border-white/15 bg-[#faf9f6] dark:bg-[#0a0a0a] text-neutral-950 dark:text-[#fafafa] hover:border-[#e54d1d] hover:text-[#e54d1d] dark:hover:border-[#ff5c28] dark:hover:text-[#ff5c28] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next video"
              className="grid h-11 w-11 place-items-center rounded-full border border-neutral-200 dark:border-white/15 bg-[#faf9f6] dark:bg-[#0a0a0a] text-neutral-950 dark:text-[#fafafa] hover:border-[#e54d1d] hover:text-[#e54d1d] dark:hover:border-[#ff5c28] dark:hover:text-[#ff5c28] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <a
            href={PROFILE.socials.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-neutral-200 dark:border-white/15 px-4 text-xs font-semibold text-neutral-950 dark:text-[#fafafa] hover:border-[#e54d1d] hover:text-[#e54d1d] dark:hover:border-[#ff5c28] dark:hover:text-[#ff5c28] transition-colors whitespace-nowrap shrink-0"
          >
            <span>YouTube Channel</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Progress Bar */}
        <div className="col-span-full h-[3px] overflow-hidden rounded-full bg-neutral-200 dark:bg-white/10">
          <div
            className="h-full rounded-full bg-[#e54d1d] dark:bg-[#ff5c28] transition-[width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </section>
  );
}
