"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/lib/data";
import FooterGame from "@/components/footer-game";

const EXPLORE_LINKS = [
  { href: "/studio", label: "Studio" },
  { href: "/communities", label: "Community" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
];

const SOCIAL_LINKS = [
  { href: PROFILE.socials.github, label: "GitHub" },
  { href: PROFILE.socials.linkedin, label: "LinkedIn" },
  { href: PROFILE.socials.twitter, label: "X / Twitter" },
  { href: PROFILE.socials.youtube, label: "YouTube" },
  { href: PROFILE.socials.instagram, label: "Instagram" },
  { href: PROFILE.socials.tiktok, label: "TikTok" },
  { href: PROFILE.socials.hashnode, label: "Hashnode" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-neutral-200/80 dark:border-white/10 bg-[#0a0a0a] text-[#f5f0eb]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 pt-12 sm:pt-24 pb-8">
        {/* Top Row: Editorial Statement + Clean 2-Column Links */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-x-8 gap-y-10 lg:gap-16 pb-12 sm:pb-20">
          {/* Left: Brand & Direct CTA */}
          <div className="col-span-2 md:col-span-6 space-y-5 sm:space-y-6">
            <Link href="/" className="inline-block group">
              <span className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#f5f0eb] group-hover:text-white transition-colors">
                {PROFILE.name}
                <span className="text-[#ff5c28]">.</span>
              </span>
            </Link>

            <p className="text-sm sm:text-base text-[#f5f0eb]/60 leading-relaxed max-w-[40ch]">
              Developer Advocate educating people and developers across software engineering, technical writing, and community.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-5">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#0a0a0a] bg-[#f5f0eb] hover:bg-[#ff5c28] hover:text-white rounded-lg transition-colors duration-300 whitespace-nowrap shrink-0"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <a
                href={PROFILE.socials.email}
                className="text-xs sm:text-sm text-[#f5f0eb]/55 hover:text-[#f5f0eb] transition-colors break-all"
              >
                {PROFILE.email}
              </a>
            </div>
          </div>

          {/* Middle: Streamlined Site Navigation */}
          <div className="col-span-1 md:col-span-3 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.14em] text-[#f5f0eb]/45 font-medium">
              Explore
            </h3>
            <ul className="space-y-3 text-sm">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-0.5 text-[#f5f0eb]/75 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Minimal Social Links */}
          <div className="col-span-1 md:col-span-3 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.14em] text-[#f5f0eb]/45 font-medium">
              Connect
            </h3>
            <ul className="space-y-3 text-sm">
              {SOCIAL_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-[#f5f0eb]/75 hover:text-white transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#f5f0eb]/35 group-hover:text-[#ff5c28] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Quiet Copyright & Back-to-Top Bar */}
        <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#f5f0eb]/45">
          <p className="flex items-center gap-2">
            <span>&copy; 2026 {PROFILE.name}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.location}</span>
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-1.5 text-xs text-[#f5f0eb]/55 hover:text-[#f5f0eb] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>

      {/* Full-width Interactive Valley Defender Game */}
      <FooterGame />
    </footer>
  );
}
