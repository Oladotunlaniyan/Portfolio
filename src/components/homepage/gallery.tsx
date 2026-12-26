"use client";

import Image from "next/image";
import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatedH2 } from "@/components/animatedText";
import { ARTICLES, LIVESTREAMS, TALKS } from "@/lib/data";

interface CarouselItem {
  type: "talk" | "article" | "press" | "livestream";
  title: string;
  metaLeft: string;
  metaRight: string;
  image: string;
  link: string;
}

export default function WritingTalksSection() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);
  const draggedDistanceRef = useRef(0);

  const [isDragging, setIsDragging] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const tribune = ARTICLES.find((a) => a.platform === "Tribune Online");
  const latestHashnode = ARTICLES.filter((a) => a.platform === "Hashnode").slice(0, 2);
  const latestDevto = ARTICLES.filter((a) => a.platform === "Dev.to").slice(0, 2);

  const items: CarouselItem[] = [
    ...(tribune
      ? [
          {
            type: "press" as const,
            title: tribune.title,
            metaLeft: tribune.platform,
            metaRight: tribune.date,
            image: tribune.image,
            link: tribune.link,
          },
        ]
      : []),
    {
      type: "talk",
      title: TALKS[0].title,
      metaLeft: TALKS[0].venue,
      metaRight: TALKS[0].year,
      image: TALKS[0].image,
      link: "/communities#workshops",
    },
    {
      type: "livestream",
      title: LIVESTREAMS[0].title,
      metaLeft: `YouTube · ${LIVESTREAMS[0].channel}`,
      metaRight: LIVESTREAMS[0].format,
      image: LIVESTREAMS[0].thumbnail,
      link: LIVESTREAMS[0].link,
    },
    ...latestHashnode.map((a) => ({
      type: "article" as const,
      title: a.title,
      metaLeft: a.platform,
      metaRight: a.date,
      image: a.image,
      link: a.link,
    })),
    {
      type: "livestream",
      title: LIVESTREAMS[1].title,
      metaLeft: `YouTube · ${LIVESTREAMS[1].channel}`,
      metaRight: LIVESTREAMS[1].format,
      image: LIVESTREAMS[1].thumbnail,
      link: LIVESTREAMS[1].link,
    },
    {
      type: "talk",
      title: TALKS[1].title,
      metaLeft: TALKS[1].venue,
      metaRight: TALKS[1].year,
      image: TALKS[1].image,
      link: "/communities#workshops",
    },
    ...latestDevto.map((a) => ({
      type: "article" as const,
      title: a.title,
      metaLeft: a.platform,
      metaRight: a.date,
      image: a.image,
      link: a.link,
    })),
    {
      type: "livestream",
      title: LIVESTREAMS[2].title,
      metaLeft: `YouTube · ${LIVESTREAMS[2].channel}`,
      metaRight: LIVESTREAMS[2].format,
      image: LIVESTREAMS[2].thumbnail,
      link: LIVESTREAMS[2].link,
    },
    {
      type: "talk",
      title: TALKS[2].title,
      metaLeft: TALKS[2].venue,
      metaRight: TALKS[2].year,
      image: TALKS[2].image,
      link: "/communities#workshops",
    },
  ];

  const updateScrollBounds = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollBounds();
    window.addEventListener("resize", updateScrollBounds);
    return () => window.removeEventListener("resize", updateScrollBounds);
  }, [updateScrollBounds]);

  const scrollByCard = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>("[data-carousel-card]");
    const step = firstCard ? firstCard.offsetWidth + 24 : 420;
    el.scrollBy({
      left: direction === "right" ? step : -step,
      behavior: "smooth",
    });
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el || e.button !== 0) return;
    isDraggingRef.current = true;
    draggedDistanceRef.current = 0;
    startXRef.current = e.pageX;
    startScrollLeftRef.current = el.scrollLeft;
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !scrollRef.current) return;
    const delta = e.pageX - startXRef.current;
    draggedDistanceRef.current = Math.max(draggedDistanceRef.current, Math.abs(delta));
    if (draggedDistanceRef.current > 4) {
      e.preventDefault();
    }
    scrollRef.current.scrollLeft = startScrollLeftRef.current - delta;
  };

  const stopDragging = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
  };

  const handleCardClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (draggedDistanceRef.current > 6) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <section className="bg-white flex flex-col justify-center py-16 sm:py-24 lg:min-h-[85vh] overflow-hidden dark:bg-neutral-950 transition-colors duration-700">
      {/* Header */}
      <div className="px-5 sm:px-6 mb-8 sm:mb-12 max-w-7xl mx-auto w-full">
        <div className="flex items-center justify-between gap-4">
          <AnimatedH2
            delay={0.2}
            className="text-3xl sm:text-4xl md:text-5xl font-light text-neutral-900 dark:text-white"
          >
            Community
          </AnimatedH2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard("left")}
              disabled={!canScrollLeft}
              aria-label="Scroll community carousel left"
              className="w-11 h-11 rounded-full border border-neutral-200 dark:border-white/15 flex items-center justify-center text-neutral-900 dark:text-[#f5f0eb] hover:border-[#e54d1d] hover:text-[#e54d1d] dark:hover:border-[#ff5c28] dark:hover:text-[#ff5c28] disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-neutral-200 dark:disabled:hover:border-white/15 disabled:hover:text-neutral-900 dark:disabled:hover:text-[#f5f0eb] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard("right")}
              disabled={!canScrollRight}
              aria-label="Scroll community carousel right"
              className="w-11 h-11 rounded-full border border-neutral-200 dark:border-white/15 flex items-center justify-center text-neutral-900 dark:text-[#f5f0eb] hover:border-[#e54d1d] hover:text-[#e54d1d] dark:hover:border-[#ff5c28] dark:hover:text-[#ff5c28] disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-neutral-200 dark:disabled:hover:border-white/15 disabled:hover:text-neutral-900 dark:disabled:hover:text-[#f5f0eb] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* User-Movable Carousel */}
      <div
        ref={scrollRef}
        onScroll={updateScrollBounds}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        className={`overflow-x-auto overflow-y-hidden scroll-pl-5 sm:scroll-pl-6 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          isDragging ? "cursor-grabbing" : "cursor-grab snap-x snap-mandatory scroll-smooth"
        }`}
      >
        <div className="flex gap-4 sm:gap-6 px-5 sm:px-6 max-w-none" style={{ width: "max-content" }}>
          {items.map((item, index) => {
            const isExternal = item.link.startsWith("http");
            return (
              <a
                key={`${item.title}-${index}`}
                data-carousel-card
                href={item.link}
                draggable={false}
                onClick={handleCardClick}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="group snap-start block shrink-0 relative overflow-hidden bg-neutral-100 dark:bg-neutral-900 rounded-xl w-[min(82vw,340px)] sm:w-[390px] md:w-[440px] h-[390px] sm:h-[500px] md:h-[540px]"
              >
                {/* Image */}
                <div className="absolute inset-0">
                  <Image
                    src={item.image}
                    fill
                    sizes="(min-width: 768px) 440px, 82vw"
                    alt={item.title}
                    draggable={false}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent" />
                </div>

                {/* Type Label */}
                <div className="absolute top-6 left-6">
                  <span className="px-3 py-1 bg-black/55 backdrop-blur-sm text-white text-xs uppercase tracking-wider border border-white/20 rounded-md">
                    {item.type}
                  </span>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8 text-white">
                  <h3 className="text-xl sm:text-3xl font-light leading-tight mb-3 sm:mb-4 line-clamp-3">
                    {item.title}
                  </h3>

                  <div className="flex justify-between gap-4 text-sm text-white/80">
                    <span className="truncate">{item.metaLeft}</span>
                    <span className="shrink-0 tabular-nums">{item.metaRight}</span>
                  </div>

                  {/* Arrow */}
                  <div className="mt-6 pt-6 border-t border-white/20">
                    <span className="text-white group-hover:translate-x-1 inline-block transition-transform duration-200">
                      →
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>

      {/* Bottom hint */}
      <div className="px-5 sm:px-6 mt-6 sm:mt-8 max-w-7xl mx-auto w-full flex flex-wrap justify-between items-center gap-3 sm:gap-4">
        <p className="text-xs text-neutral-400 uppercase tracking-wider">
          Drag or swipe · {items.length} highlights
        </p>
        <Link
          href="/communities"
          className="text-sm text-neutral-500 dark:text-neutral-400 uppercase tracking-wider hover:text-neutral-950 dark:hover:text-white transition-colors"
        >
          View all under Community →
        </Link>
      </div>
    </section>
  );
}
