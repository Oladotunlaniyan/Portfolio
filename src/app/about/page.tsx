import Image from "next/image";
import JsonLd from "@/components/json-ld";
import { aboutSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/lib/data";
import aboutPortrait from "@/assets/hero-slides/hero-blockdag-mic.jpg";
import logosIlorinImg from "@/assets/screenshots/logos-ilorin.png";
import openDesignersImg from "@/assets/project3.png";
import devfestIlorinImg from "@/assets/project6.png";
import {
  MaskLine,
  ParallaxFrame,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion-primitives";
import RecommendationsStrip from "@/components/recommendations-strip";

const SHORT_FACTS = [
  {
    label: "Now",
    value: "Learning & building in the AI space",
  },
  {
    label: "Also",
    value: "Steward, Logos Circle Ilorin · Co-Founder, Open Designers",
  },
  {
    label: "Prev.",
    value: "Weekends of AI, AIESEC in Nigeria, SmartlearnNg, Hie-lite Technologies, Sow Academy",
  },
  {
    label: "Studied",
    value: "B.Sc. Computer Science, University of Ilorin",
  },
] as const;

const INITIATIVES = [
  {
    name: "Logos Circle Ilorin",
    tag: "2025 — Present",
    role: "Steward",
    copy: "Combining hands-on technical education with local ecosystem development around decentralized, privacy-preserving, and sovereign technology.",
    image: logosIlorinImg.src,
    alt: "Logos Circle Ilorin community website preview",
    href: "https://logos-ilorin-circle.vercel.app/",
  },
  {
    name: "Open Designers",
    tag: "2024 — Present",
    role: "Co-Founder & Engineer",
    copy: "A community-driven platform uniting designers and developers to collaborate, share open resources, and showcase work across Africa.",
    image: openDesignersImg.src,
    alt: "Open Designers platform interface preview",
    href: "https://open-designers.org/",
  },
  {
    name: "DevFest Ilorin",
    tag: "2024 — 2025",
    role: "Frontend Engineer",
    copy: "Official web platform for North-Central Nigeria's largest developer conference, supporting schedules and registration for 1,000+ attendees.",
    image: devfestIlorinImg.src,
    alt: "DevFest Ilorin conference website preview",
    href: "https://devfestilorin.com/",
  },
] as const;

export const metadata = pageMetadata({
  title: "About: Developer Advocate in Nigeria",
  description:
    "How Laniyan Abdul-Qawi went from teaching web development in Ilorin to building software, leading tech communities, and working in developer advocacy.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="-mt-16 sm:-mt-20 pt-16 sm:pt-20 bg-[#faf9f6] dark:bg-[#0a0a0a] text-[#0a0a0a] dark:text-[#f5f0eb] transition-colors">
      <JsonLd data={aboutSchema} />
      {/* 1. Editorial Page Header */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 pt-10 sm:pt-24 lg:pt-28 pb-8 sm:pb-14">
        <Reveal immediate y={16} duration={0.8}>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#e54d1d] dark:text-[#ff5c28] mb-4 sm:mb-5">
            About
          </p>
        </Reveal>

        <h1 className="font-display font-bold tracking-[-0.045em] leading-[0.96] text-[clamp(2.25rem,10.2vw,5.75rem)] text-neutral-950 dark:text-[#f5f0eb] max-w-[16ch] text-balance">
          <MaskLine as="div" immediate delay={0.08} duration={1.12}>
            Developer advocate,
          </MaskLine>
          <MaskLine as="div" immediate delay={0.18} duration={1.12}>
            engineer, builder.
          </MaskLine>
        </h1>

        <Reveal immediate y={22} delay={0.28} duration={0.95}>
          <p className="mt-5 sm:mt-7 max-w-[54ch] text-base sm:text-xl leading-[1.55] text-neutral-600 dark:text-[#f5f0eb]/70 font-normal">
            I&apos;m {PROFILE.name}. I build practical software, teach developers and everyday people how technology works, and grow technical communities across Nigeria.
          </p>
        </Reveal>
      </section>

      {/* 2. Wide Editorial Portrait */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6">
        <Reveal immediate y={32} delay={0.22} duration={1.1}>
          <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9] w-full overflow-hidden rounded-2xl sm:rounded-3xl bg-neutral-900">
            <ParallaxFrame offset={26} className="w-full h-full">
              <Image
                src={aboutPortrait.src}
                fill
                sizes="(min-width: 1280px) 1232px, 100vw"
                preload
                alt="Laniyan Abdul-Qawi speaking with a microphone on stage at the BlockDAG Hackathon, Ilorin Innovation Hub"
                className="w-full h-full object-cover object-[42%_26%] scale-[1.12]"
                referrerPolicy="no-referrer"
              />
            </ParallaxFrame>
          </div>
        </Reveal>
      </section>

      {/* 3. Sticky Short Facts + Long-Form Editorial Narrative */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 py-14 sm:py-28 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Sticky Aside */}
          <Reveal
            className="lg:col-span-4 lg:sticky lg:top-28 self-start"
            y={22}
            duration={0.9}
          >
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-neutral-500 dark:text-[#f5f0eb]/50 mb-5">
              The short version
            </p>
            <ul className="space-y-5">
              {SHORT_FACTS.map((fact) => (
                <li key={fact.label} className="grid gap-1 text-[15px] leading-snug">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#e54d1d] dark:text-[#ff5c28]">
                    {fact.label}
                  </span>
                  <span className="text-neutral-800 dark:text-[#f5f0eb]/88 max-w-[34ch]">
                    {fact.value}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Right Prose Chapters */}
          <div className="lg:col-span-8 max-w-[66ch] text-[17px] sm:text-[18px] leading-[1.72] text-neutral-600 dark:text-[#f5f0eb]/72">
            <Reveal y={32} duration={1.0} className="pb-10 sm:pb-12">
              <h2 className="font-display font-semibold tracking-[-0.03em] leading-[1.08] text-3xl sm:text-4xl text-neutral-950 dark:text-[#f5f0eb] mb-5">
                Where it started
              </h2>
              <p>
                I studied Computer Science at the University of Ilorin and started teaching and building early in my degree. At{" "}
                <strong className="font-semibold text-neutral-950 dark:text-[#f5f0eb]">
                  Sow Academy
                </strong>{" "}
                (2022–2023), I taught web development fundamentals—HTML, CSS, modern JavaScript, and project-based problem solving—while building client interfaces at{" "}
                <strong className="font-semibold text-neutral-950 dark:text-[#f5f0eb]">
                  Hie-lite Technologies
                </strong>{" "}
                and mentoring junior developer interns.
              </p>
              <p className="mt-5">
                Teaching while shipping software shaped how I think about engineering: if something is hard to explain clearly, it is usually harder to use than it needs to be.
              </p>
            </Reveal>

            <Reveal
              y={32}
              duration={1.0}
              className="border-t border-neutral-200/80 dark:border-white/10 pt-10 sm:pt-12 pb-10 sm:pb-12"
            >
              <h2 className="font-display font-semibold tracking-[-0.03em] leading-[1.08] text-3xl sm:text-4xl text-neutral-950 dark:text-[#f5f0eb] mb-5">
                The work that shaped me
              </h2>
              <p>
                I co-founded{" "}
                <strong className="font-semibold text-neutral-950 dark:text-[#f5f0eb]">
                  SmartlearnNg
                </strong>
                , serving as Lead Engineer and CTO as we built low-bandwidth, accessible React and Next.js experiences that onboarded over 1,000 learners in six months. Later, I built conference websites and the primary React application for{" "}
                <strong className="font-semibold text-neutral-950 dark:text-[#f5f0eb]">
                  AIESEC in Nigeria
                </strong>{" "}
                (serving 2,000+ members across 15 states) and shipped the official web platform for{" "}
                <strong className="font-semibold text-neutral-950 dark:text-[#f5f0eb]">
                  DevFest Ilorin
                </strong>{" "}
                for 1,000+ attendees.
              </p>
              <p className="mt-5">
                Alongside engineering, I spent years organizing and speaking across campus and regional communities—from{" "}
                <strong className="font-semibold text-neutral-950 dark:text-[#f5f0eb]">
                  GDG On Campus Unilorin
                </strong>{" "}
                and{" "}
                <strong className="font-semibold text-neutral-950 dark:text-[#f5f0eb]">
                  NACOSS TechFest
                </strong>{" "}
                to{" "}
                <strong className="font-semibold text-neutral-950 dark:text-[#f5f0eb]">
                  Hult Prize OnCampus
                </strong>
                , where our university program was spotlighted as a Sub-Saharan Africa Program of the Year nominee.
              </p>
            </Reveal>

            <Reveal
              y={32}
              duration={1.0}
              className="border-t border-neutral-200/80 dark:border-white/10 pt-10 sm:pt-12"
            >
              <h2 className="font-display font-semibold tracking-[-0.03em] leading-[1.08] text-3xl sm:text-4xl text-neutral-950 dark:text-[#f5f0eb] mb-5">
                What I do now
              </h2>
              <p>
                I&apos;m currently learning and building in the AI space, exploring how AI works, experimenting with new tools and workflows, and building practical applications, automations, and AI agents. Previously, I led programme execution at{" "}
                <strong className="font-semibold text-neutral-950 dark:text-[#f5f0eb]">
                  Weekends of AI
                </strong>
                , where I helped design and run weekend cohorts that equipped participants with practical AI skills, from building websites and automations to experimenting with AI agents. I also steward{" "}
                <strong className="font-semibold text-neutral-950 dark:text-[#f5f0eb]">
                  Logos Circle Ilorin
                </strong>
                , running monthly meetups and hands-on sessions around decentralized and privacy-preserving technology, and co-lead{" "}
                <strong className="font-semibold text-neutral-950 dark:text-[#f5f0eb]">
                  Open Designers
                </strong>
                .
              </p>
              <p className="mt-5">
                The rest of my time goes into writing technical essays, hosting livestreams and workshops, making educational videos on YouTube, and shipping software projects in Outpost that turn complex ideas into tools people can actually use.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Initiatives & Platforms (3-Column Grid) */}
      <section className="border-t border-neutral-200/80 dark:border-white/10 py-14 sm:py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 space-y-8 sm:space-y-12">
          <Reveal y={26}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#e54d1d] dark:text-[#ff5c28] mb-3">
                  Initiatives
                </p>
                <h2 className="font-display font-semibold tracking-[-0.035em] leading-[1.04] text-3xl sm:text-4xl lg:text-5xl text-neutral-950 dark:text-[#f5f0eb]">
                  <MaskLine>Communities &amp; platforms</MaskLine>
                </h2>
              </div>
              <Link
                href="/studio"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 dark:text-[#f5f0eb]/70 hover:text-[#e54d1d] dark:hover:text-[#ff5c28] transition-colors whitespace-nowrap shrink-0"
              >
                <span>See all builds in Outpost</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <StaggerGroup
            stagger={0.09}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {INITIATIVES.map((item) => (
              <StaggerItem key={item.name} y={34} duration={0.92} className="h-full">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group h-full flex flex-col rounded-2xl overflow-hidden border border-neutral-200/80 dark:border-white/10 bg-white dark:bg-[#111111] transition-colors hover:border-neutral-300 dark:hover:border-white/25"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                    <Image
                      src={item.image}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      alt={item.alt}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-500 dark:text-[#f5f0eb]/50 tabular-nums">
                      {item.tag}
                    </p>
                    <div className="mt-2.5 flex items-start justify-between gap-3">
                      <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-neutral-950 dark:text-[#f5f0eb] group-hover:text-[#e54d1d] dark:group-hover:text-[#ff5c28] transition-colors">
                        {item.name}
                      </h3>
                      <ArrowUpRight className="w-4 h-4 shrink-0 mt-1 text-neutral-400 group-hover:text-[#e54d1d] dark:group-hover:text-[#ff5c28] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </div>
                    <p className="mt-1 font-mono text-xs text-[#e54d1d] dark:text-[#ff5c28]">
                      {item.role}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-[#f5f0eb]/65">
                      {item.copy}
                    </p>
                  </div>
                </a>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 4b. LinkedIn Recommendations Strip */}
      <RecommendationsStrip variant="about" />

      {/* 5. Press & Organisers Split Band */}
      <section className="border-t border-neutral-200/80 dark:border-white/10 py-14 sm:py-24">
        <Reveal y={28} duration={0.95} className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#e54d1d] dark:text-[#ff5c28] mb-3">
                Press &amp; organisers
              </p>
              <h2 className="font-display font-semibold tracking-[-0.035em] leading-[1.06] text-3xl sm:text-4xl text-neutral-950 dark:text-[#f5f0eb] text-balance">
                Need a bio or headshot?
              </h2>
            </div>

            <div className="lg:col-span-7 max-w-[60ch] space-y-6">
              <p className="text-base sm:text-[17px] leading-[1.68] text-neutral-600 dark:text-[#f5f0eb]/72">
                <strong className="font-semibold text-neutral-950 dark:text-[#f5f0eb]">
                  Short bio.
                </strong>{" "}
                {PROFILE.fullName} ({PROFILE.alias}) is a developer advocate, software engineer, and community builder based in Nigeria. He is currently learning and building in the AI space, previously led programme execution at Weekends of AI, stewards Logos Circle Ilorin, and co-founded Open Designers and SmartlearnNg. Over the past four years, he has built web platforms for communities and conferences including DevFest Ilorin and AIESEC in Nigeria, while speaking, writing, and producing educational content on modern software and decentralized systems.
              </p>

              <div className="flex flex-wrap items-center gap-5">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-neutral-950 dark:bg-[#f5f0eb] text-white dark:text-[#0a0a0a] hover:bg-[#e54d1d] dark:hover:bg-[#ff5c28] dark:hover:text-white text-sm font-medium transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]"
                >
                  <span>Request a press kit</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="/communities"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-neutral-700 dark:text-[#f5f0eb]/75 hover:text-[#e54d1d] dark:hover:text-[#ff5c28] transition-colors"
                >
                  <span>View talks &amp; sessions</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
