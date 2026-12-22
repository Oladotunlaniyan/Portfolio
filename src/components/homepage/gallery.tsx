"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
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
  const [isPaused, setIsPaused] = useState(false);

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

  const duplicatedItems = [...items, ...items];

  useEffect(() => {
    if (isPaused) return;

    const scrollSpeed = 1;
    let animationId: number;

    const scroll = () => {
      const container = scrollRef.current;
      if (!container) return;

      if (container.scrollLeft >= container.scrollWidth / 2) {
        container.scrollLeft = 0;
      } else {
        container.scrollLeft += scrollSpeed;
      }

      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationId);
  }, [isPaused]);

  return (
    <section className="min-h-screen bg-white flex flex-col justify-center py-20 overflow-hidden dark:bg-neutral-950 transition-colors duration-700">
      {/* Header */}
      <div className="px-6 mb-12 max-w-7xl mx-auto w-full">
        <div className="flex items-baseline justify-between gap-4">
          <div className="flex flex-wrap items-baseline gap-4">
            <AnimatedH2
              delay={0.2}
              className="text-4xl md:text-5xl font-light text-neutral-900 dark:text-white"
            >
              Community
            </AnimatedH2>
            <span className="text-xs sm:text-sm text-neutral-400 uppercase tracking-wider">
              Writing, Talks, Livestreams &amp; Press
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIsPaused(!isPaused)}
            className="text-xs text-neutral-400 uppercase tracking-wider hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            {isPaused ? "Play" : "Pause"}
          </button>
        </div>
      </div>

      {/* Carousel */}
      <div
        ref={scrollRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="overflow-x-hidden overflow-y-hidden scrollbar-hide"
      >
        <div className="flex gap-6 px-6" style={{ width: "max-content" }}>
          {duplicatedItems.map((item, index) => {
            const isExternal = item.link.startsWith("http");
            return (
              <a
                key={`${item.title}-${index}`}
                href={item.link}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="group block shrink-0 relative overflow-hidden bg-neutral-100 dark:bg-neutral-900 rounded-xl"
                style={{ width: "440px", height: "540px" }}
              >
                {/* Image */}
                <div className="absolute inset-0">
                  <img
                    src={item.image}
                    alt={item.title}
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
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <h3 className="text-2xl sm:text-3xl font-light leading-tight mb-4 line-clamp-3">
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
      <div className="px-6 mt-8 max-w-7xl mx-auto w-full flex flex-wrap justify-between items-center gap-4">
        <p className="text-xs text-neutral-400 uppercase tracking-wider">
          Hover to pause · {items.length} highlights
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
