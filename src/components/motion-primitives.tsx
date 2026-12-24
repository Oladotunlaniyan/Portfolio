"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

/** Signature easing curves matched from imamabubakar.com */
export const POWER4_OUT = [0.16, 1, 0.3, 1] as const;
export const POWER3_OUT = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  immediate?: boolean;
}

/** Smooth scroll-triggered vertical reveal (`y: 44 -> 0`, `opacity: 0 -> 1`). */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 44,
  duration = 1.05,
  immediate = false,
}: RevealProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration, delay, ease: POWER3_OUT }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration, delay, ease: POWER3_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MaskLineProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  delay?: number;
  duration?: number;
  immediate?: boolean;
  as?: "span" | "div";
}

/** Masked editorial line reveal (`overflow-hidden` + `y: 105% -> 0%`). */
export function MaskLine({
  children,
  className,
  innerClassName,
  delay = 0,
  duration = 1.12,
  immediate = false,
  as = "span",
}: MaskLineProps) {
  const reduced = useReducedMotion();
  const wrapperClass = `overflow-hidden ${as === "span" ? "inline-block align-bottom" : "block"} ${className ?? ""}`;

  if (reduced) {
    return (
      <span className={wrapperClass}>
        <span className={`block ${innerClassName ?? ""}`}>{children}</span>
      </span>
    );
  }

  const Wrapper = as === "span" ? "span" : "div";

  return (
    <Wrapper className={wrapperClass}>
      <motion.span
        initial={{ y: "106%", opacity: 0.001 }}
        animate={immediate ? { y: "0%", opacity: 1 } : undefined}
        whileInView={immediate ? undefined : { y: "0%", opacity: 1 }}
        viewport={immediate ? undefined : { once: true, amount: "some" }}
        transition={{ duration, delay, ease: POWER4_OUT }}
        className={`block will-change-transform ${innerClassName ?? ""}`}
      >
        {children}
      </motion.span>
    </Wrapper>
  );
}

interface StaggerGroupProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
  immediate?: boolean;
}

/** Coordinates staggered reveals across lists, grids, and stat rows. */
export function StaggerGroup({
  children,
  className,
  stagger = 0.08,
  delayChildren = 0,
  immediate = false,
}: StaggerGroupProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      animate={immediate ? "visible" : undefined}
      whileInView={immediate ? undefined : "visible"}
      viewport={immediate ? undefined : { once: true, amount: "some" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  y?: number;
  duration?: number;
}

/** Individual child inside a `<StaggerGroup>`. */
export function StaggerItem({
  children,
  className,
  y = 32,
  duration = 0.9,
}: StaggerItemProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration, ease: POWER3_OUT },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface DrawLineProps {
  className?: string;
  delay?: number;
}

/** Draws a crisp hairline divider left-to-right on scroll. */
export function DrawLine({ className, delay = 0 }: DrawLineProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div aria-hidden="true" className={className} />;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.95, delay, ease: POWER3_OUT }}
      className={`origin-left ${className ?? ""}`}
    />
  );
}

interface ParallaxFrameProps {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}

/** Continuous scroll-linked vertical parallax wrapper for photography. */
export function ParallaxFrame({
  children,
  className,
  offset = 28,
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ""}`}>
      {reduced ? (
        children
      ) : (
        <motion.div style={{ y }} className="w-full h-full will-change-transform">
          {children}
        </motion.div>
      )}
    </div>
  );
}
