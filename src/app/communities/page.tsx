import Link from "next/link";
import { ArrowRight, Users, Sparkles, HeartHandshake, CheckCircle2, ExternalLink } from "lucide-react";
import { COMMUNITIES } from "@/lib/data";

export default function CommunitiesPage() {
  return (
    <div className="py-12 sm:py-20 px-6 transition-colors duration-500">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Header */}
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            <span>Grassroots Leadership</span>
            <span aria-hidden="true">·</span>
            <span>Developer Ecosystems</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-neutral-900 dark:text-white">
            Community Building &amp; Leadership
          </h1>
          <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
            Great technology flourishes when supported by vibrant, inclusive developer communities. Over the last 4 years, I have helped build, organize, and mentor developer ecosystems across Nigeria.
          </p>
        </div>

        {/* Impact Numbers */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-2xl border border-neutral-200 dark:border-white/10 bg-neutral-50/50 dark:bg-neutral-900/40">
          <div className="space-y-1">
            <div className="text-3xl sm:text-4xl font-light text-neutral-900 dark:text-white tabular-nums">40+</div>
            <div className="text-xs uppercase tracking-wider text-neutral-500 font-medium">Events Hosted &amp; Organized</div>
          </div>
          <div className="space-y-1">
            <div className="text-3xl sm:text-4xl font-light text-neutral-900 dark:text-white tabular-nums">Thousands</div>
            <div className="text-xs uppercase tracking-wider text-neutral-500 font-medium">Dev League Members</div>
          </div>
          <div className="space-y-1">
            <div className="text-3xl sm:text-4xl font-light text-neutral-900 dark:text-white tabular-nums">1,000+</div>
            <div className="text-xs uppercase tracking-wider text-neutral-500 font-medium">Conference Attendees</div>
          </div>
          <div className="space-y-1">
            <div className="text-3xl sm:text-4xl font-light text-neutral-900 dark:text-white tabular-nums">800+</div>
            <div className="text-xs uppercase tracking-wider text-neutral-500 font-medium">Students Mentored</div>
          </div>
        </div>

        {/* Communities Showcase */}
        <div className="space-y-10">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest font-mono text-neutral-500 dark:text-neutral-400">
              Active Communities
            </span>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 dark:text-white">
              Communities I Lead &amp; Support
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {COMMUNITIES.map((community) => (
              <div
                key={community.id}
                className="group flex flex-col rounded-2xl border border-neutral-200 dark:border-white/10 overflow-hidden bg-white dark:bg-neutral-900/60 hover:shadow-xl dark:hover:border-white/20 transition-all duration-300"
              >
                {/* Photo Header */}
                <div className="relative aspect-video overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                  <img
                    src={community.image}
                    alt={community.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-black/75 backdrop-blur-xs text-white text-xs font-mono px-3 py-1 rounded-md border border-white/20">
                    {community.role}
                  </div>
                  <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-xs text-white text-xs font-mono px-3 py-1 rounded-md border border-white/20">
                    {community.impact}
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                        {community.organization}
                      </span>
                      <h3 className="text-2xl font-light text-neutral-900 dark:text-white">
                        {community.name}
                      </h3>
                    </div>

                    <p className="text-sm text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                      {community.description}
                    </p>

                    <div className="space-y-2 pt-2">
                      <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                        Key Community Outcomes:
                      </span>
                      <ul className="space-y-2">
                        {community.highlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-300 font-light">
                            <CheckCircle2 className="w-3.5 h-3.5 text-neutral-400 shrink-0 mt-0.5" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {community.link && (
                    <div className="pt-4 border-t border-neutral-100 dark:border-white/10 flex justify-end">
                      <a
                        href={community.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-900 dark:text-white hover:underline"
                      >
                        <span>Community Details</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mentorship & Leadership Philosophy */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8 sm:p-12 rounded-3xl border border-neutral-200 dark:border-white/10 bg-neutral-900 text-white">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white">
              <HeartHandshake className="w-5 h-5 text-amber-300" />
            </div>
            <h4 className="text-xl font-light">Empathy-Driven Mentorship</h4>
            <p className="text-xs text-neutral-400 font-light leading-relaxed">
              Every engineer started with a blank editor. I focus on actionable feedback, demystifying intimidating concepts, and fostering psychological safety where asking questions is celebrated.
            </p>
          </div>

          <div className="space-y-3">
            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white">
              <Users className="w-5 h-5 text-blue-300" />
            </div>
            <h4 className="text-xl font-light">Sustainable Ecosystems</h4>
            <p className="text-xs text-neutral-400 font-light leading-relaxed">
              Great communities outlast individual leaders. I build operational systems, shared roadmaps, and delegate responsibilities so student leads can step up and thrive autonomously.
            </p>
          </div>

          <div className="space-y-3">
            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white">
              <Sparkles className="w-5 h-5 text-purple-300" />
            </div>
            <h4 className="text-xl font-light">Open Collaboration</h4>
            <p className="text-xs text-neutral-400 font-light leading-relaxed">
              Whether building event websites or sharing curriculum templates, I champion open-source so communities across sub-Saharan Africa can replicate and adapt working solutions.
            </p>
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center py-6 space-y-4">
          <h3 className="text-2xl font-light text-neutral-900 dark:text-white">
            Organizing an event or starting a campus initiative?
          </h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 font-light max-w-md mx-auto">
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
