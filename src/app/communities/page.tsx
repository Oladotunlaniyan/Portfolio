import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Users,
  Sparkles,
  HeartHandshake,
  CheckCircle2,
  ExternalLink,
  Instagram,
  Play,
  Youtube,
} from "lucide-react";
import {
  ARTICLES,
  COMMUNITIES,
  COMMUNITY_ACHIEVEMENTS,
  LIVESTREAMS,
  PROFILE,
  TALKS,
} from "@/lib/data";

export default function CommunitiesPage() {
  return (
    <div className="py-12 sm:py-20 px-6 transition-colors duration-500 bg-[#faf9f6] dark:bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto space-y-24">
        {/* Header */}
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
            <span>Community</span>
            <span aria-hidden="true">·</span>
            <span>Talks, Writing &amp; Achievements</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-medium tracking-[-0.03em] text-neutral-950 dark:text-[#f5f0eb]">
            Community, Writing &amp; Talks
          </h1>
          <p className="text-lg sm:text-xl text-neutral-600 dark:text-[#f5f0eb]/65 leading-relaxed">
            Everything I share publicly lives here—communities I steward and support, speaking engagements, published technical writing, and milestones along the way.
          </p>

          <nav
            aria-label="Community page sections"
            className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs uppercase tracking-[0.12em] text-neutral-500 dark:text-[#f5f0eb]/55"
          >
            <a href="#communities" className="hover:text-[#e54d1d] dark:hover:text-[#ff5c28] transition-colors">
              Communities
            </a>
            <a href="#achievements" className="hover:text-[#e54d1d] dark:hover:text-[#ff5c28] transition-colors">
              Achievements
            </a>
            <a href="#talks" className="hover:text-[#e54d1d] dark:hover:text-[#ff5c28] transition-colors">
              Talks
            </a>
            <a href="#livestreams" className="hover:text-[#e54d1d] dark:hover:text-[#ff5c28] transition-colors">
              Livestreams ({LIVESTREAMS.length})
            </a>
            <a href="#writing" className="hover:text-[#e54d1d] dark:hover:text-[#ff5c28] transition-colors">
              Writing ({ARTICLES.length})
            </a>
          </nav>
        </div>

        {/* Impact Numbers */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-900/40">
          <div className="space-y-1">
            <div className="font-display text-3xl sm:text-4xl font-medium text-neutral-950 dark:text-white tabular-nums">40+</div>
            <div className="text-xs uppercase tracking-wider text-neutral-500 font-medium">Events Hosted &amp; Spoken</div>
          </div>
          <div className="space-y-1">
            <div className="font-display text-3xl sm:text-4xl font-medium text-neutral-950 dark:text-white tabular-nums">10,000+</div>
            <div className="text-xs uppercase tracking-wider text-neutral-500 font-medium">Developers Reached</div>
          </div>
          <div className="space-y-1">
            <div className="font-display text-3xl sm:text-4xl font-medium text-neutral-950 dark:text-white tabular-nums">1,000+</div>
            <div className="text-xs uppercase tracking-wider text-neutral-500 font-medium">Conference Attendees</div>
          </div>
          <div className="space-y-1">
            <div className="font-display text-3xl sm:text-4xl font-medium text-neutral-950 dark:text-white tabular-nums">800+</div>
            <div className="text-xs uppercase tracking-wider text-neutral-500 font-medium">Students Mentored</div>
          </div>
        </div>

        {/* 1. Active Communities */}
        <section id="communities" className="scroll-mt-24 space-y-10">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
              Ecosystems
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-neutral-950 dark:text-white">
              Communities I Steward &amp; Support
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {COMMUNITIES.map((community) => (
              <div
                key={community.id}
                className="group flex flex-col rounded-2xl border border-neutral-200 dark:border-white/10 overflow-hidden bg-white dark:bg-neutral-900/60 hover:border-neutral-400 dark:hover:border-white/25 transition-colors duration-300"
              >
                <div className="relative aspect-video overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                  <img
                    src={community.image}
                    alt={community.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                      <span className="text-[#e54d1d] dark:text-[#ff5c28] font-medium">
                        {community.role}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{community.impact}</span>
                    </div>

                    <h3 className="font-display text-2xl font-medium text-neutral-950 dark:text-white">
                      {community.name}
                    </h3>

                    <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      {community.description}
                    </p>

                    <ul className="space-y-1.5 pt-1">
                      {community.highlights.map((highlight, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-300"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-neutral-400 shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {community.link && (
                    <div className="pt-4 border-t border-neutral-100 dark:border-white/10 flex justify-end">
                      <a
                        href={community.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-950 dark:text-white hover:text-[#e54d1d] dark:hover:text-[#ff5c28] transition-colors"
                      >
                        <span>Visit community</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Community Achievements & Press */}
        <section
          id="achievements"
          className="scroll-mt-24 pt-16 border-t border-neutral-200/80 dark:border-white/10 space-y-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
                Milestones &amp; Press
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-neutral-950 dark:text-white">
                Community Achievements
              </h2>
            </div>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 dark:text-[#f5f0eb]/70 hover:text-[#e54d1d] dark:hover:text-[#ff5c28] transition-colors"
            >
              <span>Full log on LinkedIn</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <ul className="border-t border-neutral-200/90 dark:border-white/10">
            {COMMUNITY_ACHIEVEMENTS.map((item) => (
              <li
                key={item.id}
                className="py-6 border-b border-neutral-200/90 dark:border-white/10 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
              >
                <span className="md:col-span-2 text-xs text-neutral-500 dark:text-neutral-400 tabular-nums pt-1">
                  {item.year}
                </span>
                <div className="md:col-span-7 space-y-1.5">
                  <h3 className="font-display text-lg font-medium text-neutral-950 dark:text-[#f5f0eb]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#e54d1d] dark:text-[#ff5c28] font-medium">
                    {item.organization}
                  </p>
                  <p className="text-sm text-neutral-600 dark:text-[#f5f0eb]/65 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
                <div className="md:col-span-3 md:text-right pt-1">
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-neutral-950 dark:text-[#f5f0eb] hover:text-[#e54d1d] dark:hover:text-[#ff5c28] transition-colors"
                    >
                      <span>{item.linkLabel ?? "View"}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* 3. Talks & Speaking */}
        <section
          id="talks"
          className="scroll-mt-24 pt-16 border-t border-neutral-200/80 dark:border-white/10 space-y-10"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
                Speaking &amp; Workshops
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-neutral-950 dark:text-white">
                Selected Talks
              </h2>
            </div>
            <Link
              href="/workshops"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 dark:text-[#f5f0eb]/70 hover:text-[#e54d1d] dark:hover:text-[#ff5c28] transition-colors"
            >
              <span>All workshops</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TALKS.map((talk) => (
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
                <div className="p-6 space-y-2.5 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
                      <span className="text-[#e54d1d] dark:text-[#ff5c28] font-medium">
                        {talk.type}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{talk.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{talk.audience}</span>
                    </div>
                    <h3 className="font-display text-xl font-medium text-neutral-950 dark:text-[#f5f0eb] group-hover:text-[#e54d1d] dark:group-hover:text-[#ff5c28] transition-colors">
                      {talk.title}
                    </h3>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      {talk.description}
                    </p>
                  </div>
                  <p className="pt-3 text-xs text-neutral-500 dark:text-neutral-500">
                    {talk.venue} · {talk.location}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* 4. YouTube Livestreams & Channels */}
        <section
          id="livestreams"
          className="scroll-mt-24 pt-16 border-t border-neutral-200/80 dark:border-white/10 space-y-10"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
                YouTube Live &amp; Socials
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-neutral-950 dark:text-white">
                Livestreams ({LIVESTREAMS.length})
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-500 dark:text-neutral-400">
              <a
                href={PROFILE.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#e54d1d] dark:hover:text-[#ff5c28] transition-colors"
              >
                <Youtube className="w-3.5 h-3.5" />
                <span>@laniyanabdulqawi</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={PROFILE.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#e54d1d] dark:hover:text-[#ff5c28] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>@dotun.io</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {LIVESTREAMS.map((stream) => (
              <a
                key={stream.id}
                href={stream.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-neutral-200 dark:border-white/10 overflow-hidden bg-white dark:bg-neutral-900/50 hover:border-neutral-400 dark:hover:border-white/25 transition-colors"
              >
                <div>
                  <div className="relative aspect-video overflow-hidden bg-neutral-950">
                    <img
                      src={stream.thumbnail}
                      alt={stream.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition-colors flex items-center justify-center">
                      <span className="w-12 h-12 rounded-full bg-black/70 border border-white/25 backdrop-blur-xs text-white flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                        <Play className="w-5 h-5 fill-white ml-0.5" />
                      </span>
                    </div>
                  </div>

                  <div className="p-6 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                      <span className="text-[#e54d1d] dark:text-[#ff5c28] font-medium">
                        {stream.format}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{stream.channel}</span>
                    </div>
                    <h3 className="font-display text-lg font-medium leading-snug text-neutral-950 dark:text-[#f5f0eb] group-hover:text-[#e54d1d] dark:group-hover:text-[#ff5c28] transition-colors">
                      {stream.title}
                    </h3>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed line-clamp-3">
                      {stream.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-neutral-100 dark:border-white/10 flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
                  <span>Watch on YouTube</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:text-[#e54d1d] dark:group-hover:text-[#ff5c28] transition-colors" />
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* 5. Published Writing (Tribune Online, Hashnode & Dev.to) */}
        <section
          id="writing"
          className="scroll-mt-24 pt-16 border-t border-neutral-200/80 dark:border-white/10 space-y-10"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
                Tribune Online · Hashnode · Dev.to
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-neutral-950 dark:text-white">
                Writing &amp; Press ({ARTICLES.length})
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-500 dark:text-neutral-400">
              <a
                href="https://devdotun.hashnode.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#e54d1d] dark:hover:text-[#ff5c28] transition-colors"
              >
                <span>Hashnode</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://dev.to/laniyanabdulqawi"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#e54d1d] dark:hover:text-[#ff5c28] transition-colors"
              >
                <span>Dev.to</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {ARTICLES.map((article) => (
              <a
                key={article.id}
                href={article.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between"
              >
                <div className="space-y-3.5">
                  <div className="relative aspect-[16/10] w-full rounded-[14px] overflow-hidden border border-neutral-200/80 dark:border-white/10 bg-neutral-100 dark:bg-neutral-900">
                    <img
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
                      <span className="text-[#e54d1d] dark:text-[#ff5c28] font-medium">
                        {article.platform}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.date}</span>
                    </div>

                    <h3 className="font-display text-lg font-medium leading-snug text-neutral-950 dark:text-[#f5f0eb] group-hover:text-[#e54d1d] dark:group-hover:text-[#ff5c28] transition-colors">
                      {article.title}
                    </h3>

                    <p className="text-sm text-neutral-600 dark:text-[#f5f0eb]/65 line-clamp-2 leading-relaxed">
                      {article.summary}
                    </p>
                  </div>
                </div>

                <div className="pt-3 mt-3 border-t border-neutral-200/70 dark:border-white/10 flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
                  <span>{article.tags.slice(0, 2).join(" · ")}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:text-[#e54d1d] dark:group-hover:text-[#ff5c28] transition-colors" />
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Mentorship & Leadership Philosophy */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8 sm:p-12 rounded-3xl border border-neutral-200 dark:border-white/10 bg-neutral-900 text-white">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white">
              <HeartHandshake className="w-5 h-5 text-amber-300" />
            </div>
            <h4 className="text-xl font-light">Empathy-Driven Mentorship</h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Every engineer started with a blank editor. I focus on actionable feedback, demystifying intimidating concepts, and fostering psychological safety where asking questions is celebrated.
            </p>
          </div>

          <div className="space-y-3">
            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white">
              <Users className="w-5 h-5 text-blue-300" />
            </div>
            <h4 className="text-xl font-light">Sustainable Ecosystems</h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Great communities outlast individual leaders. I build operational systems, shared roadmaps, and delegate responsibilities so student leads can step up and thrive autonomously.
            </p>
          </div>

          <div className="space-y-3">
            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white">
              <Sparkles className="w-5 h-5 text-purple-300" />
            </div>
            <h4 className="text-xl font-light">Open Collaboration</h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Whether building event websites or sharing curriculum templates, I champion open-source so communities across sub-Saharan Africa can replicate and adapt working solutions.
            </p>
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center py-6 space-y-4">
          <h3 className="text-2xl font-light text-neutral-900 dark:text-white">
            Organizing an event or starting a campus initiative?
          </h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-md mx-auto">
            I am always open to speaking at community meetups, mentoring hackathon teams, and advising developer organizers.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 font-medium text-sm hover:opacity-90 transition-opacity"
          >
            <span>Invite Me to Your Community</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
