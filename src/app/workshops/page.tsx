"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mic, Video, Youtube, MapPin, Users, Play } from "lucide-react";
import { TALKS, LIVESTREAMS, PROFILE, Talk } from "@/lib/data";

const TALK_FILTERS = ["All", "Keynote", "Technical Talk", "Workshop"] as const;

export default function WorkshopsPage() {
  const [selectedType, setSelectedType] = useState<string>("All");

  const filteredTalks =
    selectedType === "All"
      ? TALKS
      : TALKS.filter((talk) => talk.type === selectedType);

  return (
    <div className="py-12 sm:py-20 px-6 transition-colors duration-500">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Header */}
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            <span>Workshops &amp; Speaking</span>
            <span aria-hidden="true">·</span>
            <span>40+ Events</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-neutral-900 dark:text-white">
            Speeches, Keynotes &amp; Sessions
          </h1>
          <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
            From 500-seat university auditorium keynotes to intimate live-coding workshops, here are the talks, technical sessions, and hands-on classes I have led across developer communities.
          </p>
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 p-8 rounded-2xl border border-neutral-200 dark:border-white/10 bg-neutral-50/60 dark:bg-neutral-900/40">
          <div className="space-y-1">
            <div className="text-3xl font-light text-neutral-900 dark:text-white tabular-nums">40+</div>
            <div className="text-xs font-medium text-neutral-600 dark:text-neutral-300">
              Talks &amp; Workshops Delivered
            </div>
            <div className="text-xs text-neutral-400 dark:text-neutral-500 font-light">
              Conferences, university auditoriums &amp; meetups
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-3xl font-light text-neutral-900 dark:text-white tabular-nums">1,170+</div>
            <div className="text-xs font-medium text-neutral-600 dark:text-neutral-300">
              Featured Session Attendees
            </div>
            <div className="text-xs text-neutral-400 dark:text-neutral-500 font-light">
              Engineers, founders &amp; computing students
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-3xl font-light text-neutral-900 dark:text-white">Live Coding</div>
            <div className="text-xs font-medium text-neutral-600 dark:text-neutral-300">
              Practical Teaching Format
            </div>
            <div className="text-xs text-neutral-400 dark:text-neutral-500 font-light">
              Attendees leave with working apps &amp; repos
            </div>
          </div>
        </div>

        {/* Filter & Sessions Grid */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-200/80 dark:border-white/10">
            <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200/60 dark:border-white/10">
              {TALK_FILTERS.map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 whitespace-nowrap ${
                    selectedType === type
                      ? "bg-white dark:bg-white/20 text-neutral-950 dark:text-white shadow-xs"
                      : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="text-xs text-neutral-500 font-mono tabular-nums">
              Showing {filteredTalks.length} of {TALKS.length} featured sessions
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredTalks.map((talk: Talk) => (
              <div
                key={talk.id}
                className="group flex flex-col rounded-2xl border border-neutral-200 dark:border-white/10 overflow-hidden bg-white dark:bg-neutral-900/60 hover:shadow-xl dark:hover:border-white/25 transition-all duration-300"
              >
                <div className="relative aspect-video overflow-hidden bg-neutral-100 dark:bg-neutral-800 border-b border-neutral-200 dark:border-white/10">
                  <img
                    src={talk.image}
                    alt={talk.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-black/75 backdrop-blur-xs text-white text-xs font-mono px-3 py-1 rounded-md border border-white/20">
                    {talk.type}
                  </div>
                </div>

                <div className="p-7 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 font-mono">
                      <span>{talk.venue}</span>
                      <span aria-hidden="true">·</span>
                      <span>{talk.year}</span>
                    </div>

                    <h2 className="text-2xl font-light text-neutral-900 dark:text-white leading-snug">
                      {talk.title}
                    </h2>

                    <p className="text-sm text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                      {talk.description}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-neutral-100 dark:border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs">
                    <div className="flex flex-wrap items-center gap-4 text-neutral-500 dark:text-neutral-400 font-mono">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" />
                        {talk.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5" />
                        {talk.audience}
                      </span>
                    </div>

                    <a
                      href={talk.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-neutral-950 dark:text-white font-medium hover:underline underline-offset-4"
                    >
                      <span>Session Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recorded Livestreams */}
        <div className="space-y-8 pt-6 border-t border-neutral-200/80 dark:border-white/10">
          <div className="space-y-1.5">
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
              Recorded Live Sessions
            </span>
            <h2 className="text-3xl font-light tracking-tight text-neutral-900 dark:text-white">
              YouTube Livestreams
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LIVESTREAMS.map((stream) => (
              <a
                key={stream.id}
                href={stream.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-neutral-200 dark:border-white/10 overflow-hidden bg-white dark:bg-neutral-900/60 hover:border-neutral-400 dark:hover:border-white/25 transition-all"
              >
                <div>
                  <div className="relative aspect-video overflow-hidden bg-neutral-950">
                    <img
                      src={stream.thumbnail}
                      alt={stream.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition-colors flex items-center justify-center">
                      <span className="w-11 h-11 rounded-full bg-black/70 border border-white/25 text-white flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                        <Play className="w-4 h-4 fill-white ml-0.5" />
                      </span>
                    </div>
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
                      {stream.format} · {stream.channel}
                    </div>
                    <h3 className="text-lg font-light text-neutral-900 dark:text-white leading-snug">
                      {stream.title}
                    </h3>
                  </div>
                </div>
                <div className="px-5 py-3.5 border-t border-neutral-100 dark:border-white/10 flex items-center justify-between text-xs text-neutral-600 dark:text-neutral-300">
                  <span>Watch on YouTube</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Recorded Tutorials & Video Sessions */}
        <div className="p-8 sm:p-12 rounded-3xl border border-neutral-200 dark:border-white/10 bg-neutral-900 text-white flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-400">
              <Video className="w-4 h-4" />
              <span>Video Tutorials &amp; Recorded Sessions</span>
            </div>
            <h3 className="text-3xl font-light tracking-tight">
              Developer Education on YouTube
            </h3>
            <p className="text-sm text-neutral-400 font-light leading-relaxed">
              Watch live-coding sessions, architectural walk-throughs, and technical tutorials covering Next.js, full-stack web engineering, and decentralized protocols.
            </p>
          </div>

          <a
            href={PROFILE.socials.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-xl bg-white text-neutral-900 font-medium text-sm hover:bg-neutral-200 transition-colors inline-flex items-center gap-2.5 shrink-0"
          >
            <Youtube className="w-5 h-5 text-red-600" />
            <span>Visit @laniyanabdulqawi</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Invite CTA */}
        <div className="text-center py-6 space-y-5">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-neutral-100 dark:bg-white/10 text-neutral-900 dark:text-white">
            <Mic className="w-5 h-5" />
          </div>
          <h3 className="text-2xl sm:text-3xl font-light text-neutral-900 dark:text-white">
            Invite Me to Speak or Lead a Workshop
          </h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 font-light max-w-lg mx-auto">
            Available for conference keynotes, hands-on technical workshops, panel discussions, and developer bootcamp sessions.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 font-medium text-sm hover:opacity-90 transition-opacity"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
