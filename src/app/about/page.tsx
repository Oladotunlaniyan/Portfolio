import Link from "next/link";
import { ArrowRight, MapPin, GraduationCap, Briefcase, CheckCircle2, Building, Calendar } from "lucide-react";
import heroImage from "@/assets/hero.jpg";
import { PROFILE, EXPERIENCES, EDUCATION } from "@/lib/data";

const MILESTONES = [
  {
    period: "2025 — Present",
    title: "Sovereign Web & Global Developer Advocacy",
    description: "Spearheading local workshops on decentralized protocols (Logos, Waku P2P), speaking at Hult Prize OnCampus 2025, and exploring the frontiers of AI-assisted engineering workflows."
  },
  {
    period: "2024",
    title: "Platform Engineering & Large-Scale Conferences",
    description: "Built the official web platform for Devfest Ilorin (1,000+ attendees), keynoted NACOSS Techfest to 500+ students, and formalized a bi-weekly technical writing and video tutorial cadence."
  },
  {
    period: "2023",
    title: "Community Technical Leadership & GDGOC Hub",
    description: "Architected the open-source GDGOC Unilorin Resource Hub, mentored hundreds of rising student developers, and facilitated study jams across modern web engineering stacks."
  },
  {
    period: "2021 — 2022",
    title: "Foundational Software Engineering & EdTech",
    description: "Co-founded and engineered Smartlearn's frontend (scaling to 1,000+ users), developed client platforms at Hie-lite Technologies, and tutored software engineering at Sow Academy."
  }
];

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-20 px-6 transition-colors duration-500">
      <div className="max-w-7xl mx-auto space-y-24">
        {/* Top Split: Narrative & Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Narrative (Left) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
              <span>Personal Narrative</span>
              <span aria-hidden="true">·</span>
              <span>Professional Journey</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-neutral-900 dark:text-white leading-[1.1]">
              Engineering Rigor Meets Empathic Advocacy
            </h1>

            <div className="space-y-4 text-base sm:text-lg text-neutral-600 dark:text-neutral-300 font-light leading-relaxed">
              <p>
                I&apos;m <strong className="font-medium text-neutral-900 dark:text-white">{PROFILE.fullName}</strong> (known across developer communities as <strong className="font-medium text-neutral-900 dark:text-white">{PROFILE.alias}</strong>). I&apos;ve spent over 4 years working at the dynamic intersection of code and community.
              </p>
              <p>
                Throughout this journey, I have built systems that serve thousands of users and written documentation that engineers actually read and retain. The work splits naturally, yet both require the exact same rigor: one in programming languages, type contracts, and runtime performance; the other in clarity of thought, narrative structure, and empathy for the developer reading your guides.
              </p>
              <p>
                From co-founding EdTech platforms like <strong className="font-medium text-neutral-900 dark:text-white">Smartlearn</strong> and engineering full-stack web applications at <strong className="font-medium text-neutral-900 dark:text-white">Hie-lite Technologies</strong>, to founding <strong className="font-medium text-neutral-900 dark:text-white">Dev League</strong> and leading technical initiatives for <strong className="font-medium text-neutral-900 dark:text-white">Google Developer Groups On Campus</strong>, I focus on building technology that lasts and communities that thrive.
              </p>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4 text-xs font-mono text-neutral-500">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-neutral-400" />
                <span>{PROFILE.location}</span>
              </div>
              <span aria-hidden="true">·</span>
              <span>Computer Science B.Sc. (Unilorin)</span>
              <span aria-hidden="true">·</span>
              <span>Available Globally</span>
            </div>
          </div>

          {/* Portrait & Fast Facts (Right) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative aspect-4/5 rounded-3xl overflow-hidden border border-neutral-200 dark:border-white/10 shadow-2xl bg-neutral-100 dark:bg-neutral-900">
              <img
                src={heroImage.src}
                alt={PROFILE.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                <div className="text-xl font-medium tracking-tight">{PROFILE.name}</div>
                <div className="text-xs text-neutral-300 font-mono">{PROFILE.tagline}</div>
              </div>
            </div>

            {/* Quote Card */}
            <div className="p-6 rounded-2xl border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-neutral-900/50">
              <blockquote className="text-sm font-light text-neutral-700 dark:text-neutral-300 italic leading-relaxed">
                &ldquo;The best user experience is invisible. You only notice it when it&apos;s absent.&rdquo;
              </blockquote>
            </div>
          </div>
        </div>

        {/* Work Experience Section (From LinkedIn) */}
        <div className="space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Career History</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 dark:text-white">
                Professional Experience
              </h2>
            </div>
            <p className="text-xs text-neutral-500 font-mono">
              Engineering Roles · EdTech Ventures · Developer Mentorship
            </p>
          </div>

          <div className="space-y-8">
            {EXPERIENCES.map((exp) => (
              <div
                key={exp.id}
                className="p-8 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-900/40 space-y-6 hover:shadow-lg dark:hover:border-white/20 transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-2xl font-light text-neutral-900 dark:text-white">
                        {exp.role}
                      </h3>
                      <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-neutral-100 dark:bg-white/10 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-white/10">
                        {exp.type}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400 font-light">
                      <span className="flex items-center gap-1.5 font-medium text-neutral-900 dark:text-white">
                        <Building className="w-4 h-4 text-neutral-400" />
                        {exp.company}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                        {exp.period}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-neutral-600 dark:text-neutral-300 font-light leading-relaxed">
                  {exp.description}
                </p>

                {/* Key Achievements */}
                <div className="space-y-2 pt-1">
                  <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                    Key Deliverables &amp; Outcomes:
                  </span>
                  <ul className="space-y-2">
                    {exp.achievements.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-neutral-600 dark:text-neutral-300 font-light">
                        <CheckCircle2 className="w-3.5 h-3.5 text-neutral-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech & Competencies */}
                <div className="pt-4 border-t border-neutral-100 dark:border-white/10 flex flex-wrap items-center gap-2 text-xs font-mono text-neutral-500">
                  {exp.skills.map((skill, sIdx) => (
                    <span key={skill}>
                      {skill}
                      {sIdx < exp.skills.length - 1 ? " ·" : ""}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education Section (From LinkedIn) */}
        <div className="space-y-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Academic Foundation</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 dark:text-white">
              Education
            </h2>
          </div>

          <div className="p-8 sm:p-10 rounded-2xl border border-neutral-200 dark:border-white/10 bg-linear-to-br from-neutral-50 via-white to-neutral-100/60 dark:from-neutral-900/60 dark:via-neutral-900/30 dark:to-neutral-950 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="text-2xl font-light text-neutral-900 dark:text-white">
                  {EDUCATION.degree} in {EDUCATION.field}
                </div>
                <div className="text-base text-neutral-700 dark:text-neutral-300 font-medium">
                  {EDUCATION.institution}
                </div>
              </div>
              <div className="text-xs font-mono text-neutral-500 sm:text-right">
                <div>{EDUCATION.location}</div>
                <div className="text-neutral-400">{EDUCATION.period}</div>
              </div>
            </div>

            <p className="text-sm text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
              {EDUCATION.details}
            </p>

            <div className="space-y-2 pt-2 border-t border-neutral-200/60 dark:border-white/10">
              <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                Academic Leadership &amp; Community Highlights:
              </span>
              <ul className="space-y-2">
                {EDUCATION.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-neutral-600 dark:text-neutral-300 font-light">
                    <CheckCircle2 className="w-3.5 h-3.5 text-neutral-400 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Milestones Timeline */}
        <div className="space-y-8">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest font-mono text-neutral-500 dark:text-neutral-400">
              Progression
            </span>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 dark:text-white">
              Career &amp; Community Milestones
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MILESTONES.map((milestone, idx) => (
              <div
                key={idx}
                className="p-8 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-900/40 space-y-3"
              >
                <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                  {milestone.period}
                </span>
                <h3 className="text-xl font-medium text-neutral-900 dark:text-white">
                  {milestone.title}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                  {milestone.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Technical & Advocacy Skillsets */}
        <div className="space-y-8">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest font-mono text-neutral-500 dark:text-neutral-400">
              Toolbox
            </span>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 dark:text-white">
              Core Competencies &amp; Toolkit
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-900/40 space-y-4">
              <h3 className="text-lg font-medium text-neutral-900 dark:text-white">
                Software Engineering
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                Full-stack development with a strong focus on clean architecture, component composition, and web performance.
              </p>
              <div className="flex flex-wrap gap-2 pt-2 text-xs font-mono text-neutral-500">
                <span>TypeScript</span>
                <span aria-hidden="true">·</span>
                <span>JavaScript</span>
                <span aria-hidden="true">·</span>
                <span>Next.js</span>
                <span aria-hidden="true">·</span>
                <span>React</span>
                <span aria-hidden="true">·</span>
                <span>Node.js</span>
                <span aria-hidden="true">·</span>
                <span>Tailwind CSS</span>
                <span aria-hidden="true">·</span>
                <span>REST APIs</span>
              </div>
            </div>

            <div className="p-8 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-900/40 space-y-4">
              <h3 className="text-lg font-medium text-neutral-900 dark:text-white">
                DevRel &amp; Advocacy
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                Empowering developers with production-grade documentation, onboarding friction logs, and active feedback synthesis.
              </p>
              <div className="flex flex-wrap gap-2 pt-2 text-xs font-mono text-neutral-500">
                <span>Tech Writing</span>
                <span aria-hidden="true">·</span>
                <span>Public Speaking</span>
                <span aria-hidden="true">·</span>
                <span>Keynotes</span>
                <span aria-hidden="true">·</span>
                <span>Tutorials</span>
                <span aria-hidden="true">·</span>
                <span>Friction Audits</span>
                <span aria-hidden="true">·</span>
                <span>Sample Repos</span>
              </div>
            </div>

            <div className="p-8 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-900/40 space-y-4">
              <h3 className="text-lg font-medium text-neutral-900 dark:text-white">
                Decentralized &amp; Community
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                Protocol education, peer-to-peer systems, and sustainable community architecture across developer networks.
              </p>
              <div className="flex flex-wrap gap-2 pt-2 text-xs font-mono text-neutral-500">
                <span>Waku P2P</span>
                <span aria-hidden="true">·</span>
                <span>Logos Stack</span>
                <span aria-hidden="true">·</span>
                <span>Community Building</span>
                <span aria-hidden="true">·</span>
                <span>Conference Organizing</span>
                <span aria-hidden="true">·</span>
                <span>Mentorship</span>
              </div>
            </div>
          </div>
        </div>

        {/* Call to action */}
        <div className="p-8 sm:p-12 rounded-3xl border border-neutral-200 dark:border-white/10 bg-neutral-950 text-white flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="text-2xl sm:text-3xl font-light">Let&apos;s build or collaborate</h3>
            <p className="text-sm text-neutral-400 font-light max-w-lg">
              Currently open to developer advocacy roles, conference keynote invitations, and impactful technical collaborations.
            </p>
          </div>
          <Link
            href="/contact"
            className="px-6 py-3.5 rounded-xl bg-white text-neutral-900 text-sm font-medium hover:bg-neutral-200 transition-colors inline-flex items-center gap-2 shrink-0"
          >
            <span>Get in Touch</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
