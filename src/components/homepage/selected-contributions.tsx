"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import aiesecIcon from "@/assets/logos/aiesec-icon.png";
import gdgIcon from "@/assets/logos/gdg-icon.svg";
import openDesignersIcon from "@/assets/logos/open-designers-icon.png";
import hieliteLogo from "@/assets/logos/hielite-logo.png";
import logosOrgIcon from "@/assets/logos/logos-org.svg";
import weekendsofaiIcon from "@/assets/logos/weekendsofai.svg";
import hashnodeIcon from "@/assets/logos/hashnode.svg";
import devtoLogo from "@/assets/logos/devto.png";
import freecodecampIcon from "@/assets/logos/freecodecamp.svg";

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

interface ContributionItem {
  id: string;
  index: string;
  mark?: string;
  logo?: string;
  logoClass?: string;
  name: string;
  meta: string;
  period: string;
  description: string;
  highlights: string[];
  tags: string[];
  href?: string;
  hrefLabel?: string;
}

const CONTRIBUTIONS: ContributionItem[] = [
  {
    id: "weekendsofai",
    index: "01",
    logo: weekendsofaiIcon.src,
    logoClass: "w-5 h-5 rounded-[3px] object-contain dark:invert opacity-85",
    name: "Weekends of AI",
    meta: "Programme Lead · AI Education",
    period: "Oct–Dec 2026",
    description:
      "Leading programme execution for Weekends of AI, helping participants build practical AI skills—from websites and automations to AI agents—over focused weekend cohorts.",
    highlights: [
      "Directed weekend build-series programming, scheduling, and participant flow",
      "Coordinated hands-on learning tracks focused on shipping practical AI projects",
    ],
    tags: ["Programme Leadership", "AI Education", "Community Operations"],
    href: "https://weekendsofai.com/",
    hrefLabel: "Visit weekendsofai.com",
  },
  {
    id: "logos-circle-ilorin",
    index: "02",
    logo: logosOrgIcon.src,
    logoClass: "w-5 h-5 object-contain dark:invert opacity-80",
    name: "Logos Circle Ilorin",
    meta: "Steward · Education & Ecosystem",
    period: "2025–Present",
    description:
      "Stewarding the Ilorin chapter by combining technical education with community and ecosystem development around decentralized, privacy-preserving technology.",
    highlights: [
      "Led local technical education sessions introducing developers to peer-to-peer protocols",
      "Stewarded community growth through meetups, workshops, and ecosystem collaboration",
    ],
    tags: ["Technical Education", "Ecosystem Development", "Community"],
    href: "https://logos-ilorin-circle.vercel.app/",
    hrefLabel: "Visit chapter site",
  },
  {
    id: "open-designers",
    index: "03",
    logo: openDesignersIcon.src,
    logoClass: "w-5 h-5 object-contain brightness-0 dark:invert opacity-80",
    name: "Open Designers",
    meta: "Frontend Engineer · Open Source",
    period: "2024–Present",
    description:
      "Contributed as a frontend engineer to an open-source community platform uniting UI/UX designers and developers around free design resources and kits.",
    highlights: [
      "Built frontend experiences for open-designers.org showcasing community design systems",
      "Supported accessible discovery of free templates and starter kits reaching 300+ creatives",
    ],
    tags: ["React", "TypeScript", "Frontend Engineering", "Open Source"],
    href: "https://open-designers.org/",
    hrefLabel: "Visit open-designers.org",
  },
  {
    id: "aiesec",
    index: "04",
    logo: aiesecIcon.src,
    logoClass: "w-5 h-5 rounded-[4px] object-cover",
    name: "AIESEC in Nigeria",
    meta: "Frontend Engineer · National Platform",
    period: "2024–2025",
    description:
      "Worked as a frontend engineer building conference websites and the primary web application supporting AIESEC in Nigeria's national programs and exchanges.",
    highlights: [
      "Built conference websites and the primary React.js web application serving 2,000+ members across 15 states",
      "Applied mobile-first strategies driving a 60% boost in mobile user engagement",
      "Reduced load times by 40% while meeting WCAG 2.1 accessibility standards",
    ],
    tags: ["React.js", "TypeScript", "WCAG 2.1", "Performance"],
    href: "https://www.aiesec.ng/",
    hrefLabel: "Visit aiesec.ng",
  },
  {
    id: "devfest-ilorin",
    index: "05",
    logo: gdgIcon.src,
    logoClass: "w-5 h-5 object-contain",
    name: "DevFest Ilorin",
    meta: "Frontend Engineer · Conference",
    period: "2024–2025",
    description:
      "Contributed as a frontend engineer building the official conference website for the largest annual developer gathering in Kwara State.",
    highlights: [
      "Shipped responsive frontend interfaces on devfestilorin.com serving 1,000+ attendees",
      "Kept mobile performance fast across ticket releases, speaker lineups, and schedules",
    ],
    tags: ["Next.js", "TypeScript", "Frontend Engineering"],
    href: "https://devfestilorin.com/",
    hrefLabel: "Visit devfestilorin.com",
  },
  {
    id: "gdgoc-unilorin",
    index: "06",
    logo: gdgIcon.src,
    logoClass: "w-5 h-5 object-contain",
    name: "GDG On Campus",
    meta: "Technical Lead · Unilorin",
    period: "2023–2025",
    description:
      "Leading technical workshops, mentoring student developers, and guiding software engineering curriculum for one of the most active campus developer communities in Nigeria.",
    highlights: [
      "Engineered the GDGOC Resource Hub to onboard hundreds of student developers",
      "Organized study jams on Google Cloud, web development, and open source (800+ mentored)",
    ],
    tags: ["Developer Advocacy", "Workshops", "Mentorship"],
  },
  {
    id: "smartlearn",
    index: "07",
    mark: "SL",
    name: "SmartlearnNg",
    meta: "Lead Engineer & CTO · EdTech",
    period: "2023–2024",
    description:
      "Co-founded and spearheaded end-to-end engineering of an EdTech MVP tailored to Nigerian educational frameworks.",
    highlights: [
      "Architected responsive React.js and Next.js interfaces that increased user engagement by 40%",
      "Onboarded over 1,000 active students and learners within the first six months",
    ],
    tags: ["React.js", "Next.js", "JavaScript", "EdTech"],
  },
  {
    id: "hielite",
    index: "08",
    logo: hieliteLogo.src,
    logoClass: "w-6 h-6 object-contain",
    name: "Hie-lite Technologies",
    meta: "Front-End Developer · Client Work",
    period: "2022–2023",
    description:
      "Developed and deployed dynamic, responsive web applications, created custom UI component libraries, and optimized frontend delivery for client products.",
    highlights: [
      "Built performant web interfaces with sub-second page loads and mobile-first layouts",
      "Mentored junior developer interns in modern JavaScript, Git workflows, and best practices",
    ],
    tags: ["JavaScript", "React", "Responsive UI", "Mentorship"],
  },
  {
    id: "sow-academy",
    index: "09",
    mark: "SA",
    name: "Sow Academy",
    meta: "Tutor · Web Curriculum",
    period: "2022–2023",
    description:
      "Delivered hands-on instruction in core web development technologies, structured project-based coding exercises, and guided students and interns.",
    highlights: [
      "Instructed students in HTML5, CSS3, modern JavaScript, and algorithmic problem-solving",
      "Designed approachable curriculum modules that boosted student project completion rates",
    ],
    tags: ["Instruction", "HTML/CSS", "JavaScript", "Curriculum Design"],
  },
];

interface CommunityStripItem {
  id: string;
  label: string;
  descriptor: string;
  logo?: string;
  logoClass?: string;
  wordmarkClass?: string;
}

const OTHER_COMMUNITIES: CommunityStripItem[] = [
  {
    id: "freecodecamp",
    label: "freeCodeCamp",
    descriptor: "Technical Writing",
    logo: freecodecampIcon.src,
    logoClass: "w-6 h-6 object-contain dark:invert",
    wordmarkClass: "font-mono font-semibold text-[19px] tracking-[-0.02em]",
  },
  {
    id: "hashnode",
    label: "Hashnode",
    descriptor: "Developer Blog",
    logo: hashnodeIcon.src,
    logoClass: "w-5 h-5 object-contain grayscale contrast-125",
    wordmarkClass: "font-display font-semibold text-[21px] tracking-[-0.02em]",
  },
  {
    id: "devto",
    label: "Dev.to",
    descriptor: "Engineering Essays",
    logo: devtoLogo.src,
    logoClass: "h-5 w-auto object-contain dark:invert",
    wordmarkClass: "font-display font-semibold text-[21px] tracking-[-0.02em]",
  },
  {
    id: "dev-league",
    label: "Dev League",
    descriptor: "Founder & Lead",
    wordmarkClass: "font-display font-semibold text-[21px] tracking-[-0.02em]",
  },
  {
    id: "nacoss-unilorin",
    label: "NACOSS Unilorin",
    descriptor: "Software Director · TechFest",
    wordmarkClass: "font-display font-semibold text-[20px] tracking-[0.02em]",
  },
  {
    id: "dxmentorship",
    label: "DXMentorship",
    descriptor: "DevRel Guides",
    wordmarkClass: "font-display font-semibold text-[20px] tracking-[-0.015em]",
  },
];

function CommunityMarqueeTrack({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <ul
      aria-hidden={ariaHidden}
      className="flex shrink-0 items-center py-4 sm:py-7"
    >
      {OTHER_COMMUNITIES.map((item) => (
        <li
          key={`${item.id}-${ariaHidden ? "dup" : "main"}`}
          className="flex items-center shrink-0"
        >
          <div className="inline-flex items-center gap-3.5 text-neutral-900 dark:text-[#f5f0eb]">
            <span className="inline-flex items-center gap-2.5 opacity-90">
              {item.logo && (
                <img
                  src={item.logo}
                  alt={ariaHidden ? "" : item.label}
                  className={item.logoClass}
                />
              )}
              <span className={`leading-none whitespace-nowrap ${item.wordmarkClass ?? "font-display font-semibold text-[20px]"}`}>
                {item.label}
              </span>
            </span>

            <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-neutral-500 dark:text-[#f5f0eb]/50 whitespace-nowrap">
              {item.descriptor}
            </span>
          </div>

          <span
            aria-hidden="true"
            className="mx-7 sm:mx-14 w-2 h-2 rotate-45 rounded-[1px] bg-[#e54d1d] dark:bg-[#ff5c28] shrink-0"
          />
        </li>
      ))}
    </ul>
  );
}

export default function SelectedContributions() {
  const [openId, setOpenId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="contributions"
      aria-labelledby="selected-contributions-heading"
      className="px-5 sm:px-6 py-16 sm:py-32 lg:py-40 bg-[#faf9f6] dark:bg-[#0a0a0a] text-[#0a0a0a] dark:text-[#f5f0eb] border-t border-neutral-200/80 dark:border-[#f5f0eb]/15 transition-colors overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Head — matches bouayaben.com Selected Work */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 32 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1, ease: EXPO_OUT }}
          className="mb-12 sm:mb-14 flex items-baseline justify-between gap-4"
        >
          <h2
            id="selected-contributions-heading"
            className="text-[clamp(0.72rem,0.68rem+0.18vw,0.82rem)] uppercase tracking-[0.14em] font-medium text-neutral-500 dark:text-[#f5f0eb]/55"
          >
            Selected Contributions
          </h2>
          <p
            aria-hidden="true"
            className="text-[clamp(0.72rem,0.68rem+0.18vw,0.82rem)] uppercase tracking-[0.14em] font-medium text-neutral-500 dark:text-[#f5f0eb]/55 tabular-nums"
          >
            ({String(CONTRIBUTIONS.length).padStart(2, "0")})
          </p>
        </motion.div>

        {/* Oversized Editorial Hairline List */}
        <ul className="list-none">
          {CONTRIBUTIONS.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <motion.li
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 48 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 1.1,
                  ease: EXPO_OUT,
                  delay: prefersReducedMotion ? 0 : Math.min(idx * 0.08, 0.48),
                }}
                className="border-t border-neutral-200/90 dark:border-[#f5f0eb]/15 last:border-b"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`contribution-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="group w-full py-[clamp(1.5rem,4vw,2.75rem)] grid grid-cols-[2.25rem_1fr] md:grid-cols-[3.5rem_1fr_auto_6.5rem_2rem] items-baseline gap-x-4 md:gap-x-8 gap-y-2 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#e54d1d] dark:focus-visible:outline-[#ff5c28] focus-visible:outline-offset-[-2px]"
                >
                  {/* Index */}
                  <span className="text-[clamp(0.72rem,0.68rem+0.18vw,0.82rem)] text-neutral-500 dark:text-[#f5f0eb]/55 tabular-nums">
                    {item.index}
                  </span>

                  {/* Oversized Display Title with smooth expo.out shift */}
                  <h3 className="font-display font-medium leading-[1.05] tracking-[-0.025em] text-[clamp(1.6rem,1.25rem+3.1vw,4.25rem)] text-neutral-950 dark:text-[#f5f0eb] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:group-hover:translate-x-[0.35em] md:group-focus-visible:translate-x-[0.35em] break-words">
                    {item.name}
                  </h3>

                  {/* Uppercase Tracked Meta */}
                  <p className="col-start-2 md:col-start-auto text-[clamp(0.7rem,0.67rem+0.16vw,0.8rem)] uppercase tracking-[0.12em] text-neutral-500 dark:text-[#f5f0eb]/55">
                    {item.meta}
                  </p>

                  {/* Right-aligned Period */}
                  <span className="col-start-2 md:col-start-auto text-[clamp(0.7rem,0.67rem+0.16vw,0.8rem)] text-neutral-500 dark:text-[#f5f0eb]/55 md:text-right tabular-nums whitespace-nowrap">
                    {item.period}
                  </span>

                  {/* Accent Arrow Slide-In */}
                  <span
                    aria-hidden="true"
                    className={`hidden md:inline-block justify-self-end text-[clamp(1.2rem,1.05rem+0.7vw,1.7rem)] leading-none text-[#e54d1d] dark:text-[#ff5c28] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen
                        ? "opacity-100 translate-x-0 rotate-90"
                        : "opacity-0 -translate-x-[0.5em] group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0"
                    }`}
                  >
                    →
                  </span>
                </button>

                {/* Expandable Contribution Details */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`contribution-panel-${item.id}`}
                      initial={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      animate={
                        prefersReducedMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }
                      }
                      exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: EXPO_OUT }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 pt-1 pl-0 sm:pl-[3.25rem] md:pl-[5.5rem] pr-0 sm:pr-4 md:pr-12 max-w-4xl space-y-5 sm:space-y-6">
                        <div className="flex items-start gap-4">
                          <span
                            aria-hidden="true"
                            className="shrink-0 mt-0.5 w-9 h-9 rounded-lg border border-neutral-200 dark:border-[#f5f0eb]/15 bg-white dark:bg-white/[0.04] flex items-center justify-center overflow-hidden"
                          >
                            {item.logo ? (
                              <img src={item.logo} alt="" className={item.logoClass} />
                            ) : (
                              <span className="font-display text-xs font-semibold tracking-[0.04em] text-neutral-700 dark:text-[#f5f0eb]/75">
                                {item.mark}
                              </span>
                            )}
                          </span>

                          <p className="text-base leading-relaxed text-neutral-600 dark:text-[#f5f0eb]/70 max-w-[60ch]">
                            {item.description}
                          </p>
                        </div>

                        <ul className="space-y-2 text-sm text-neutral-700 dark:text-[#f5f0eb]/80 md:pl-[3.25rem]">
                          {item.highlights.map((point) => (
                            <li key={point} className="flex items-start gap-3">
                              <span
                                aria-hidden="true"
                                className="mt-2 w-1.5 h-1.5 rounded-full bg-[#e54d1d] dark:bg-[#ff5c28] shrink-0"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="pt-2 md:pl-[3.25rem] flex flex-wrap items-center justify-between gap-4 text-xs">
                          <p className="uppercase tracking-[0.1em] text-neutral-500 dark:text-[#f5f0eb]/45">
                            {item.tags.join(" · ")}
                          </p>
                          {item.href && (
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 font-medium text-neutral-950 dark:text-[#f5f0eb] hover:text-[#e54d1d] dark:hover:text-[#ff5c28] transition-colors"
                            >
                              <span>{item.hrefLabel ?? "Visit link"}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>

        {/* Quiet label above full-bleed continuous ecosystem marquee */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: EXPO_OUT }}
          className="pt-14 sm:pt-16 pb-5"
        >
          <p className="text-[clamp(0.72rem,0.68rem+0.18vw,0.82rem)] uppercase tracking-[0.14em] text-neutral-500 dark:text-[#f5f0eb]/45">
            Other communities &amp; places I&apos;ve contributed
          </p>
        </motion.div>
      </div>

      {/* Full-width continuous diamond-separated marquee */}
      <div
        aria-label="Other communities and places contributed"
        className="marquee-wrapper -mx-5 sm:-mx-6 overflow-hidden border-y border-neutral-200/90 dark:border-[#f5f0eb]/15"
      >
        <div className="flex w-max animate-marquee-ticker-slow">
          <CommunityMarqueeTrack />
          <CommunityMarqueeTrack ariaHidden />
        </div>
      </div>
    </section>
  );
}
