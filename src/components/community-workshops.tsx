"use client";

import { useState } from "react";
import { ArrowUpRight, MapPin, Users } from "lucide-react";
import { TALKS, type Talk } from "@/lib/data";

const TALK_FILTERS = ["All", "Keynote", "Technical Talk", "Workshop"] as const;

export default function CommunityWorkshops() {
  const [selectedType, setSelectedType] = useState<string>("All");

  const filteredTalks =
    selectedType === "All"
      ? TALKS
      : TALKS.filter((talk) => talk.type === selectedType);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-200/80 dark:border-white/10">
        <div className="flex flex-wrap items-center gap-1.5">
          {TALK_FILTERS.map((type) => {
            const active = selectedType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedType(type)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? "bg-neutral-950 text-white dark:bg-[#f5f0eb] dark:text-[#0a0a0a]"
                    : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200/60 dark:hover:bg-white/10 hover:text-neutral-950 dark:hover:text-white"
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>

        <span className="text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
          {filteredTalks.length} of {TALKS.length} sessions
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredTalks.map((talk: Talk) => (
          <a
            key={talk.id}
            href={talk.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col rounded-2xl border border-neutral-200 dark:border-white/10 overflow-hidden bg-white dark:bg-neutral-900/50 hover:border-neutral-400 dark:hover:border-white/25 transition-colors"
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-neutral-100 dark:bg-neutral-800">
              <img
                src={talk.image}
                alt={talk.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
                  <span className="text-[#e54d1d] dark:text-[#ff5c28] font-medium">
                    {talk.type}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{talk.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{talk.venue}</span>
                </div>
                <h3 className="font-display text-xl font-medium text-neutral-950 dark:text-[#f5f0eb] group-hover:text-[#e54d1d] dark:group-hover:text-[#ff5c28] transition-colors">
                  {talk.title}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {talk.description}
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-100 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-500 dark:text-neutral-400">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{talk.location}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5" />
                    <span>{talk.audience}</span>
                  </span>
                </div>

                <span className="inline-flex items-center gap-1 font-medium text-neutral-950 dark:text-[#f5f0eb] group-hover:text-[#e54d1d] dark:group-hover:text-[#ff5c28] transition-colors">
                  <span>Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
