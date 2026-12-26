"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { motion, useReducedMotion } from "motion/react";
import { POWER3_OUT } from "@/components/motion-primitives";

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis inertial smooth scrolling for desktop wheel while preserving crisp native touch scrolling on mobile
  useEffect(() => {
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      anchors: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  // Reset scroll to top smoothly on route changes (when no hash)
  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else if (typeof window !== "undefined") {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return (
    <motion.div
      key={pathname}
      // Fade only: a vertical offset would show a gap behind the transparent navbar.
      initial={reduced ? false : { opacity: 0.01 }}
      animate={reduced ? undefined : { opacity: 1 }}
      transition={{ duration: 0.48, ease: POWER3_OUT }}
      className="flex-1 flex flex-col min-w-0"
    >
      {children}
    </motion.div>
  );
}
