"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import ThemeToggle from "@/components/themetoggle";

const NAV_LINKS = [
  { href: "/studio", label: "Studio" },
  { href: "/communities", label: "Community" },
  { href: "/blog", label: "Blog" },
];

export default function Navbar() {
  const pathname = usePathname() || "/";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setPastHero(y > Math.max(240, window.innerHeight - 96));
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [pathname]);

  const overDarkHero = pathname === "/" && !pastHero && !mobileMenuOpen;

  const isLinkActive = (href: string) => {
    if (href === "/studio") {
      return pathname.startsWith("/studio") || pathname.startsWith("/engineering");
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          overDarkHero
            ? "bg-transparent border-b border-transparent"
            : scrolled
            ? "bg-[#faf9f6]/90 dark:bg-[#0a0a0a]/90 backdrop-blur-md border-b border-neutral-200/70 dark:border-white/10 shadow-xs"
            : "bg-[#faf9f6]/75 dark:bg-[#0a0a0a]/75 backdrop-blur-xs border-b border-transparent"
        }`}
      >
        <div
          className={`max-w-7xl mx-auto px-6 flex items-center justify-between gap-6 transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled ? "h-14 sm:h-16" : "h-16 sm:h-20"
          }`}
        >
          {/* Left: Brand Wordmark + Left-aligned Desktop Nav Links */}
          <div className="flex items-center gap-8">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="group flex items-center gap-0.5 whitespace-nowrap shrink-0"
            >
              <span
                className={`text-base sm:text-lg font-medium tracking-tight transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 ${
                  overDarkHero ? "text-[#f5f0eb]" : "text-neutral-900 dark:text-[#f5f0eb]"
                }`}
              >
                Laniyan Abdul-Qawi
              </span>
              <span
                aria-hidden="true"
                className="text-lg font-semibold text-[#e54d1d] dark:text-[#ff5c28] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                .
              </span>
            </Link>

            <nav
              className="hidden lg:flex items-center gap-1 isolate"
              onMouseLeave={() => setHoveredHref(null)}
            >
              {NAV_LINKS.map((link) => {
                const isActive = isLinkActive(link.href);
                const showHighlight = hoveredHref ? hoveredHref === link.href : isActive;

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onMouseEnter={() => setHoveredHref(link.href)}
                    className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-300 whitespace-nowrap shrink-0 ${
                      overDarkHero
                        ? isActive || hoveredHref === link.href
                          ? "text-[#f5f0eb]"
                          : "text-[#f5f0eb]/75 hover:text-[#f5f0eb]"
                        : isActive || hoveredHref === link.href
                        ? "text-neutral-950 dark:text-[#f5f0eb]"
                        : "text-neutral-600 dark:text-neutral-400"
                    }`}
                  >
                    {showHighlight && (
                      <motion.span
                        layoutId="navbar-hover-pill"
                        transition={{ type: "spring", stiffness: 165, damping: 24, mass: 0.9 }}
                        className={`absolute inset-0 z-0 rounded-lg ${
                          overDarkHero
                            ? "bg-white/15"
                            : "bg-neutral-200/70 dark:bg-white/10"
                        }`}
                      />
                    )}

                    <span className="relative z-10">{link.label}</span>

                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-underline"
                        transition={{ type: "spring", stiffness: 180, damping: 26, mass: 0.9 }}
                        className="absolute left-4 right-4 bottom-1 z-10 h-[1.5px] bg-[#e54d1d] dark:bg-[#ff5c28] rounded-full"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Zone 3: CTA & Controls */}
          <div className="flex items-center gap-3 shrink-0">
            <ThemeToggle inverted={overDarkHero} />

            <Link
              href="/contact"
              className={`group hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97] whitespace-nowrap shrink-0 ${
                overDarkHero
                  ? "text-[#0a0a0a] bg-[#f5f0eb] hover:bg-[#ff5c28] hover:text-white"
                  : "text-white dark:text-[#0a0a0a] bg-neutral-950 dark:bg-[#f5f0eb] hover:bg-[#e54d1d] dark:hover:bg-[#ff5c28] dark:hover:text-white"
              }`}
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            {/* Mobile hamburger button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className={`lg:hidden p-2 rounded-lg transition-colors duration-300 ${
                overDarkHero
                  ? "text-[#f5f0eb] hover:bg-white/15"
                  : "text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/10"
              }`}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer rendered outside backdrop-blurred header so fixed positioning works properly */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden fixed inset-0 z-40 bg-black/40 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className={`lg:hidden fixed inset-x-0 z-50 ${
                scrolled ? "top-14 sm:top-16" : "top-16 sm:top-20"
              } bg-[#faf9f6]/98 dark:bg-[#0a0a0a]/98 backdrop-blur-xl border-b border-neutral-200 dark:border-neutral-800 p-6 shadow-xl`}
            >
              <nav className="flex flex-col space-y-1">
                {NAV_LINKS.map((link, index) => {
                  const isActive = isLinkActive(link.href);
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: index * 0.06,
                        duration: 0.32,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                          isActive
                            ? "bg-neutral-100 dark:bg-white/10 text-neutral-900 dark:text-white font-semibold"
                            : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white hover:bg-neutral-50 dark:hover:bg-white/5"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  );
                })}
                <div className="pt-4 mt-2 border-t border-neutral-200 dark:border-neutral-800">
                  <Link
                    href="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 text-sm font-medium rounded-xl text-white bg-neutral-950 dark:bg-[#f5f0eb] dark:text-[#0a0a0a] transition-opacity"
                  >
                    <span>Let&apos;s Talk</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
