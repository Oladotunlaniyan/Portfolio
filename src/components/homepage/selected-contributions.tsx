"use client";

import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import aiesecIcon from "@/assets/logos/aiesec-icon.png";
import gdgIcon from "@/assets/logos/gdg-icon.svg";
import openDesignersIcon from "@/assets/logos/open-designers-icon.png";
import hieliteLogo from "@/assets/logos/hielite-logo.png";
import logosOrgIcon from "@/assets/logos/logos-org.svg";
import weekendsofaiIcon from "@/assets/logos/weekendsofai.svg";
import hashnodeIcon from "@/assets/logos/hashnode.svg";
import devtoLogo from "@/assets/logos/devto.png";

interface ContributionItem {
  id: string;
  mark?: string;
  logo?: string;
  logoClass?: string;
  name: string;
  role: string;
  period?: string;
  description: string;
  highlights: string[];
  tags: string[];
  href?: string;
  hrefLabel?: string;
}

const CONTRIBUTIONS: ContributionItem[] = [
  {
    id: "weekendsofai",
    logo: weekendsofaiIcon.src,
    logoClass: "w-5 h-5 rounded-[3px] object-contain dark:invert opacity-80 group-hover:opacity-100 transition-all",
    name: "Weekends of AI",
    role: "Programme Lead",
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
    logo: logosOrgIcon.src,
    logoClass: "w-5 h-5 object-contain dark:invert opacity-70 group-hover:opacity-100 transition-all",
    name: "Logos Circle Ilorin",
    role: "Steward · Technical Education & Ecosystem Development",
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
    id: "aiesec",
    logo: aiesecIcon.src,
    logoClass: "w-5 h-5 rounded-[4px] object-cover grayscale group-hover:grayscale-0 transition-all",
    name: "AIESEC in Nigeria",
    role: "Frontend Engineer · Conference Websites & Primary Web App",
    period: "Aug 2024–2025",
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
    logo: gdgIcon.src,
    logoClass: "w-5 h-5 object-contain grayscale group-hover:grayscale-0 transition-all",
    name: "DevFest Ilorin",
    role: "Frontend Engineer",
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
    id: "open-designers",
    logo: openDesignersIcon.src,
    logoClass: "w-5 h-5 object-contain brightness-0 dark:invert opacity-70 group-hover:opacity-100 transition-all",
    name: "Open Designers",
    role: "Frontend Engineer",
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
    id: "smartlearn",
    mark: "SL",
    name: "SmartlearnNg",
    role: "Lead Engineer & CTO · EdTech Product",
    period: "Jan 2023–Sep 2024",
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
    logo: hieliteLogo.src,
    logoClass: "w-6 h-6 object-contain grayscale group-hover:grayscale-0 transition-all",
    name: "Hie-lite Technologies",
    role: "Front-End Developer · Client Products",
    period: "Aug 2022–Feb 2023",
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
    mark: "SA",
    name: "Sow Academy",
    role: "Software Development Tutor · Web Curriculum",
    period: "Feb 2022–Jan 2023",
    description:
      "Delivered hands-on instruction in core web development technologies, structured project-based coding exercises, and guided students and interns.",
    highlights: [
      "Instructed students in HTML5, CSS3, modern JavaScript, and algorithmic problem-solving",
      "Designed approachable curriculum modules that boosted student project completion rates",
    ],
    tags: ["Instruction", "HTML/CSS", "JavaScript", "Curriculum Design"],
  },
  {
    id: "gdgoc-unilorin",
    logo: gdgIcon.src,
    logoClass: "w-5 h-5 object-contain grayscale group-hover:grayscale-0 transition-all",
    name: "GDG On Campus Unilorin",
    role: "Core Team & Technical Lead",
    description:
      "Leading technical workshops, mentoring student developers, and guiding software engineering curriculum for one of the most active campus developer communities in Nigeria.",
    highlights: [
      "Engineered the GDGOC Resource Hub to onboard hundreds of student developers",
      "Organized study jams on Google Cloud, web development, and open source (800+ mentored)",
    ],
    tags: ["Developer Advocacy", "Workshops", "Mentorship"],
  },
];

export default function SelectedContributions() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section
      aria-labelledby="selected-contributions-heading"
      className="px-6 py-20 sm:py-24 bg-[#faf9f6] dark:bg-[#0a0a0a] text-[#0a0a0a] dark:text-[#f5f0eb] border-t border-neutral-200/80 dark:border-white/10 transition-colors"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-xl mb-10 sm:mb-12">
          <h2
            id="selected-contributions-heading"
            className="font-display font-medium tracking-[-0.03em] text-3xl sm:text-4xl text-neutral-950 dark:text-[#f5f0eb]"
          >
            Selected contributions.
          </h2>
          <p className="mt-2.5 text-sm sm:text-[15px] text-neutral-600 dark:text-[#f5f0eb]/50">
            Teams I&apos;ve built with, and some early work.
          </p>
        </div>

        {/* Hairline accordion list */}
        <ul className="border-t border-neutral-200/90 dark:border-white/10">
          {CONTRIBUTIONS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <li
                key={item.id}
                className="border-b border-neutral-200/90 dark:border-white/10"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`contribution-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="group w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e54d1d] rounded-sm"
                >
                  <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                    <span
                      aria-hidden="true"
                      className="shrink-0 w-7 h-7 rounded-md border border-neutral-300/70 dark:border-white/12 bg-white dark:bg-white/[0.04] flex items-center justify-center overflow-hidden"
                    >
                      {item.logo ? (
                        <img
                          src={item.logo}
                          alt=""
                          className={item.logoClass}
                        />
                      ) : (
                        <span className="font-display text-[10px] font-semibold tracking-[0.04em] text-neutral-600 dark:text-[#f5f0eb]/65 group-hover:text-neutral-950 dark:group-hover:text-[#f5f0eb] transition-colors">
                          {item.mark}
                        </span>
                      )}
                    </span>

                    <div className="min-w-0 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="font-display font-medium text-[15px] sm:text-base text-neutral-950 dark:text-[#f5f0eb]">
                        {item.name}
                      </span>
                      <span className="text-sm text-neutral-500 dark:text-[#f5f0eb]/45">
                        · {item.role}
                        {item.period ? ` · ${item.period}` : ""}
                      </span>
                    </div>
                  </div>

                  <Plus
                    className={`w-4 h-4 shrink-0 text-neutral-400 dark:text-[#f5f0eb]/40 group-hover:text-neutral-950 dark:group-hover:text-[#f5f0eb] transition-transform duration-300 ${
                      isOpen ? "rotate-45 text-[#e54d1d] dark:text-[#ff5c28]" : ""
                    }`}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`contribution-panel-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 pl-[2.625rem] sm:pl-11 pr-6 max-w-3xl space-y-4">
                        <p className="text-sm leading-relaxed text-neutral-600 dark:text-[#f5f0eb]/70">
                          {item.description}
                        </p>

                        <ul className="space-y-1.5 text-sm text-neutral-700 dark:text-[#f5f0eb]/75">
                          {item.highlights.map((point) => (
                            <li key={point} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 w-1 h-1 rounded-full bg-[#e54d1d] dark:bg-[#ff5c28] shrink-0"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="pt-1 flex flex-wrap items-center justify-between gap-4 text-xs">
                          <p className="text-neutral-500 dark:text-[#f5f0eb]/45">
                            {item.tags.join(" · ")}
                          </p>
                          {item.href && (
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-medium text-neutral-950 dark:text-[#f5f0eb] hover:text-[#e54d1d] dark:hover:text-[#ff5c28] transition-colors"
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
              </li>
            );
          })}
        </ul>

        {/* Quiet bottom ecosystem & writing row with authentic logos */}
        <div className="pt-10 sm:pt-12">
          <p className="text-xs text-neutral-500 dark:text-[#f5f0eb]/45 mb-5">
            Other communities &amp; places I&apos;ve contributed
          </p>
          <ul className="flex flex-wrap items-center gap-x-8 sm:gap-x-10 gap-y-4">
            <li className="group inline-flex items-center gap-1.5 opacity-60 hover:opacity-100 transition-opacity">
              <img
                src={hashnodeIcon.src}
                alt="Hashnode"
                className="w-4 h-4 object-contain grayscale group-hover:grayscale-0 transition-all"
              />
              <span className="font-display text-sm font-medium text-neutral-800 dark:text-[#f5f0eb]">
                Hashnode
              </span>
            </li>

            <li className="group inline-flex items-center gap-1.5 opacity-60 hover:opacity-100 transition-opacity">
              <img
                src={devtoLogo.src}
                alt="DEV Community"
                className="h-4 w-auto object-contain dark:invert"
              />
              <span className="font-display text-sm font-medium text-neutral-800 dark:text-[#f5f0eb]">
                Dev.to
              </span>
            </li>

            <li className="font-display text-sm font-medium text-neutral-500 dark:text-[#f5f0eb]/45 hover:text-neutral-950 dark:hover:text-[#f5f0eb] transition-colors">
              Dev League
            </li>

            <li className="font-display text-sm font-medium text-neutral-500 dark:text-[#f5f0eb]/45 hover:text-neutral-950 dark:hover:text-[#f5f0eb] transition-colors">
              NACOSS Unilorin
            </li>

            <li className="font-display text-sm font-medium text-neutral-500 dark:text-[#f5f0eb]/45 hover:text-neutral-950 dark:hover:text-[#f5f0eb] transition-colors">
              DXMentorship
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
