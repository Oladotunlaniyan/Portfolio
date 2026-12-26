"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import ThemeToggle from "@/components/themetoggle";

const NAV_LINKS = [
  { href: "/studio", label: "Studio" },
  { href: "/communities", label: "Community" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
];

/** Far enough to ignore tiny scroll bounces at the top of the page. */
const SCROLL_THRESHOLD_PX = 8;

const subscribeToScroll = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};

export default function Navbar() {
  const pathname = usePathname() || "/";
  const [openForPathname, setOpenForPathname] = useState<string | null>(null);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  const mobileMenuOpen = openForPathname === pathname;
  const setMobileMenuOpen = (next: boolean) => {
    setOpenForPathname(next ? pathname : null);
  };

  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > SCROLL_THRESHOLD_PX,
    () => false
  );
  const showBackground = scrolled || mobileMenuOpen;
  // The home hero is a dark photo in both themes, so the bar needs light text on top of it.
  const overDarkHero = pathname === "/" && !showBackground;

  // Lock background scroll & close on Escape while mobile menu is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenForPathname(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);

  const isLinkActive = (href: string) => {
    if (href === "/studio") {
      return pathname.startsWith("/studio") || pathname.startsWith("/engineering");
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-[background-color,border-color] duration-300 ${
          showBackground
            ? "bg-[#faf9f6]/92 dark:bg-[#0a0a0a]/92 backdrop-blur-md border-neutral-200/70 dark:border-white/10"
            : "bg-transparent border-transparent"
        } ${overDarkHero ? "dark" : ""}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3 sm:gap-6 h-16 sm:h-20">
          {/* Left: Brand Wordmark */}
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="group flex items-center gap-0.5 whitespace-nowrap shrink-0 min-h-[44px]"
          >
            <span className="text-[15px] sm:text-lg font-medium tracking-tight text-neutral-900 dark:text-[#f5f0eb] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5">
              Laniyan Abdul-Qawi
            </span>
            <span
              aria-hidden="true"
              className="text-lg font-semibold text-[#e54d1d] dark:text-[#ff5c28] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              .
            </span>
          </Link>

          {/* Right: Desktop Nav Links, Theme Toggle & CTA */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-1 isolate mr-2"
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
                      isActive || hoveredHref === link.href
                        ? "text-neutral-950 dark:text-[#f5f0eb]"
                        : "text-neutral-600 dark:text-neutral-400"
                    }`}
                  >
                    {showHighlight && (
                      <motion.span
                        layoutId="navbar-hover-pill"
                        transition={{ type: "spring", stiffness: 165, damping: 24, mass: 0.9 }}
                        className="absolute inset-0 z-0 rounded-lg bg-neutral-200/70 dark:bg-white/10"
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

            <ThemeToggle inverted={overDarkHero} />

            <Link
              href="/contact"
              className="group hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97] whitespace-nowrap shrink-0 text-white dark:text-[#0a0a0a] bg-neutral-950 dark:bg-[#f5f0eb] hover:bg-[#e54d1d] dark:hover:bg-[#ff5c28] dark:hover:text-white"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            {/* Mobile hamburger button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden min-w-10 min-h-10 flex items-center justify-center rounded-lg transition-colors duration-200 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-white/10 active:bg-neutral-200/70 dark:active:bg-white/15 cursor-pointer"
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
              transition={{ duration: 0.25 }}
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden fixed inset-0 z-40 bg-black/45 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden fixed inset-x-0 z-50 top-16 sm:top-20 max-h-[calc(100svh-4rem)] sm:max-h-[calc(100svh-5rem)] overflow-y-auto bg-[#faf9f6]/98 dark:bg-[#0a0a0a]/98 backdrop-blur-xl border-b border-neutral-200 dark:border-neutral-800 px-5 pt-4 pb-6 shadow-xl"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
                {NAV_LINKS.map((link, index) => {
                  const isActive = isLinkActive(link.href);
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: index * 0.04,
                        duration: 0.24,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between min-h-[48px] px-4 py-3 rounded-xl text-[16px] font-medium transition-colors ${
                          isActive
                            ? "bg-neutral-200/65 dark:bg-white/10 text-neutral-950 dark:text-white font-semibold"
                            : "text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-white/5"
                        }`}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full bg-[#e54d1d] dark:bg-[#ff5c28]"
                          />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
                <div className="pt-4 mt-3 border-t border-neutral-200 dark:border-neutral-800">
                  <Link
                    href="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full min-h-[48px] flex items-center justify-center gap-2 py-3 px-4 text-sm font-medium rounded-xl text-white bg-neutral-950 dark:bg-[#f5f0eb] dark:text-[#0a0a0a] active:scale-[0.99] transition-transform"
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
