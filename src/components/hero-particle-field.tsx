"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

interface WordParticle {
  x: number;
  y: number;
  tx: number;
  ty: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  speed: number;
}

interface DustParticle {
  x: number;
  y: number;
  size: number;
  alpha: number;
  phase: number;
  speed: number;
  isAccent: boolean;
  driftX: number;
  driftY: number;
}

export default function HeroParticleField({
  onParticlesReady,
  forceDark = false,
  sampleDelayMs = 0,
}: {
  onParticlesReady?: (ready: boolean) => void;
  forceDark?: boolean;
  sampleDelayMs?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const isDarkRef = useRef(true);
  const onReadyRef = useRef(onParticlesReady);

  useEffect(() => {
    onReadyRef.current = onParticlesReady;
  }, [onParticlesReady]);

  useEffect(() => {
    isDarkRef.current = forceDark || resolvedTheme !== "light";
  }, [forceDark, resolvedTheme]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onReadyRef.current?.(false);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let wordParticles: WordParticle[] = [];
    let dustParticles: DustParticle[] = [];

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    };

    const getAccentWord = () =>
      parent.querySelector<HTMLElement>(".hero-headline em");

    /** How far the headline's reveal animation is currently holding the word from its final spot. */
    const getRevealOffset = (word: HTMLElement) => {
      let x = 0;
      let y = 0;
      for (let el: HTMLElement | null = word; el && el !== parent; el = el.parentElement) {
        const { transform } = window.getComputedStyle(el);
        if (transform === "none") continue;
        const matrix = new DOMMatrixReadOnly(transform);
        x += matrix.m41;
        y += matrix.m42;
      }
      return { x, y };
    };

    const sampleAccentWordPoints = (): { x: number; y: number }[] => {
      const emEl = getAccentWord();
      if (!emEl) return [];

      const parentRect = parent.getBoundingClientRect();
      const emRect = emEl.getBoundingClientRect();
      if (emRect.width < 10 || emRect.height < 10) return [];

      const computed = window.getComputedStyle(emEl);
      const offscreen = document.createElement("canvas");
      const oCtx = offscreen.getContext("2d");
      if (!oCtx) return [];

      const pad = 20;
      const w = Math.ceil(emRect.width + pad * 2);
      const h = Math.ceil(emRect.height + pad * 2);
      offscreen.width = w;
      offscreen.height = h;

      oCtx.clearRect(0, 0, w, h);
      oCtx.font = `${computed.fontStyle} ${computed.fontWeight} ${computed.fontSize} ${computed.fontFamily}`;
      oCtx.textBaseline = "top";
      oCtx.fillStyle = "#ffffff";

      const text = emEl.textContent || "";
      oCtx.fillText(text, pad, pad * 0.5);

      const imageData = oCtx.getImageData(0, 0, w, h).data;
      const points: { x: number; y: number }[] = [];
      // Dense sampling so the word itself is legibly rendered out of particles
      const step = width < 640 ? 2 : 2.5;

      const reveal = getRevealOffset(emEl);
      const offsetX = emRect.left - parentRect.left - reveal.x - pad;
      const offsetY = emRect.top - parentRect.top - reveal.y - pad * 0.5;

      for (let py = 0; py < h; py += step) {
        for (let px = 0; px < w; px += step) {
          const idx = (Math.floor(py) * w + Math.floor(px)) * 4 + 3;
          const alpha = imageData[idx];
          if (alpha > 95) {
            points.push({
              x: offsetX + px + (Math.random() - 0.5) * 0.9,
              y: offsetY + py + (Math.random() - 0.5) * 0.9,
            });
          }
        }
      }

      return points;
    };

    const initParticles = () => {
      const rect = parent.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // 1. Dense particle silhouette for the italicized accent word
      const wordPoints = sampleAccentWordPoints();
      const maxWordParticles = width < 640 ? 1800 : 2800;
      const stride = wordPoints.length > maxWordParticles ? wordPoints.length / maxWordParticles : 1;
      const nextWord: WordParticle[] = [];

      const count = Math.min(wordPoints.length, maxWordParticles);
      for (let i = 0; i < count; i++) {
        const pt = wordPoints[Math.floor(i * stride)];
        nextWord.push({
          x: pt.x + (Math.random() - 0.5) * 14,
          y: pt.y + (Math.random() - 0.5) * 14,
          tx: pt.x,
          ty: pt.y,
          vx: 0,
          vy: 0,
          size: width < 640 ? 1.1 + Math.random() * 0.55 : 1.35 + Math.random() * 0.85,
          alpha: 0.78 + Math.random() * 0.22,
          phase: Math.random() * Math.PI * 2,
          speed: 0.012 + Math.random() * 0.018,
        });
      }
      wordParticles = nextWord;

      // 2. Fine cosmic-dust field across the entire hero canvas (matching mobile screenshot)
      const area = width * height;
      const dustCount = Math.min(2200, Math.max(850, Math.floor(area / 420)));
      const nextDust: DustParticle[] = [];

      for (let i = 0; i < dustCount; i++) {
        const isAccent = Math.random() < 0.22;
        nextDust.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() < 0.8 ? 0.85 : 1.35,
          alpha: isAccent ? 0.14 + Math.random() * 0.22 : 0.08 + Math.random() * 0.22,
          phase: Math.random() * Math.PI * 2,
          speed: 0.005 + Math.random() * 0.01,
          isAccent,
          driftX: (Math.random() - 0.5) * 0.12,
          driftY: (Math.random() - 0.5) * 0.12,
        });
      }
      dustParticles = nextDust;
      onReadyRef.current?.(nextWord.length > 50);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const pointerTarget = parent.parentElement ?? parent;

    let cancelled = false;
    let initTimer: ReturnType<typeof setTimeout> | null = null;
    let resizeTimer: ReturnType<typeof setTimeout> | null = null;
    let settleFrameId = 0;

    // On slow loads and in background tabs the reveal can still be running when the timer
    // fires, so keep the plain text visible until the headline has settled.
    const initWhenSettled = () => {
      if (cancelled) return;
      const word = getAccentWord();
      if (word && Math.abs(getRevealOffset(word).y) > 0.5) {
        settleFrameId = window.requestAnimationFrame(initWhenSettled);
        return;
      }
      initParticles();
    };

    const scheduleInit = (delay: number) => {
      if (initTimer) clearTimeout(initTimer);
      initTimer = setTimeout(initWhenSettled, delay);
    };

    const onResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!cancelled) initParticles();
      }, 150);
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) scheduleInit(sampleDelayMs);
      });
    } else {
      scheduleInit(sampleDelayMs);
    }

    pointerTarget.addEventListener("pointermove", onPointerMove, { passive: true });
    pointerTarget.addEventListener("pointerleave", onPointerLeave, { passive: true });
    pointerTarget.addEventListener("pointerup", onPointerLeave, { passive: true });
    pointerTarget.addEventListener("pointercancel", onPointerLeave, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    let tick = 0;
    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      const dark = isDarkRef.current;
      const inkRgb = dark ? "245, 240, 235" : "23, 23, 23";
      const accentRgb = dark ? "255, 92, 40" : "229, 77, 29";

      // Draw ambient fine grain dust
      for (let i = 0; i < dustParticles.length; i++) {
        const d = dustParticles[i];
        d.x += d.driftX;
        d.y += d.driftY;
        if (d.x < 0) d.x += width;
        if (d.x > width) d.x -= width;
        if (d.y < 0) d.y += height;
        if (d.y > height) d.y -= height;

        const pulse = 0.72 + 0.28 * Math.sin(tick * d.speed + d.phase);
        ctx.fillStyle = `rgba(${d.isAccent ? accentRgb : inkRgb}, ${(d.alpha * pulse).toFixed(3)})`;
        ctx.fillRect(d.x, d.y, d.size, d.size);
      }

      // Draw dense word particles forming the italic accent word
      const interactRadius = 90;
      for (let i = 0; i < wordParticles.length; i++) {
        const p = wordParticles[i];
        p.phase += p.speed;

        const homeX = p.tx + Math.cos(p.phase) * 0.75;
        const homeY = p.ty + Math.sin(p.phase * 0.9) * 0.75;

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < interactRadius && dist > 0.1) {
            const force = ((interactRadius - dist) / interactRadius) * 4.2;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        p.vx += (homeX - p.x) * 0.11;
        p.vy += (homeY - p.y) * 0.11;
        p.vx *= 0.82;
        p.vy *= 0.82;
        p.x += p.vx;
        p.y += p.vy;

        const flicker = 0.85 + 0.15 * Math.sin(tick * 0.04 + p.phase);
        ctx.fillStyle = `rgba(${accentRgb}, ${(p.alpha * flicker).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(animationId);
      window.cancelAnimationFrame(settleFrameId);
      if (initTimer) clearTimeout(initTimer);
      if (resizeTimer) clearTimeout(resizeTimer);
      pointerTarget.removeEventListener("pointermove", onPointerMove);
      pointerTarget.removeEventListener("pointerleave", onPointerLeave);
      pointerTarget.removeEventListener("pointerup", onPointerLeave);
      pointerTarget.removeEventListener("pointercancel", onPointerLeave);
      window.removeEventListener("resize", onResize);
    };
  }, [sampleDelayMs]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 h-full w-full"
    />
  );
}
