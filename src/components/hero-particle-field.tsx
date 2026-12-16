"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

interface Particle {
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
  isAccent: boolean;
  isWordParticle: boolean;
}

export default function HeroParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const isDarkRef = useRef(true);

  useEffect(() => {
    isDarkRef.current = resolvedTheme !== "light";
  }, [resolvedTheme]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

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
    let particles: Particle[] = [];

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    };

    const sampleAccentWordPoints = (rectWidth: number, rectHeight: number): { x: number; y: number }[] => {
      const emEl = parent.querySelector(".hero-headline em") as HTMLElement | null;
      if (!emEl) return [];

      const parentRect = parent.getBoundingClientRect();
      const emRect = emEl.getBoundingClientRect();
      if (emRect.width < 10 || emRect.height < 10) return [];

      const computed = window.getComputedStyle(emEl);
      const offscreen = document.createElement("canvas");
      const oCtx = offscreen.getContext("2d");
      if (!oCtx) return [];

      const pad = 16;
      const w = Math.ceil(emRect.width + pad * 2);
      const h = Math.ceil(emRect.height + pad * 2);
      offscreen.width = w;
      offscreen.height = h;

      oCtx.clearRect(0, 0, w, h);
      oCtx.font = `${computed.fontStyle} ${computed.fontWeight} ${computed.fontSize} ${computed.fontFamily}`;
      oCtx.textBaseline = "top";
      oCtx.fillStyle = "#ffffff";

      const text = emEl.textContent || "";
      oCtx.fillText(text, pad, pad * 0.6);

      const imageData = oCtx.getImageData(0, 0, w, h).data;
      const points: { x: number; y: number }[] = [];
      const step = Math.max(3, Math.round(Math.min(rectWidth, rectHeight) / 180));

      const offsetX = emRect.left - parentRect.left - pad;
      const offsetY = emRect.top - parentRect.top - pad * 0.6;

      for (let py = 0; py < h; py += step) {
        for (let px = 0; px < w; px += step) {
          const alpha = imageData[(py * w + px) * 4 + 3];
          if (alpha > 110) {
            points.push({
              x: offsetX + px,
              y: offsetY + py,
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

      const wordPoints = sampleAccentWordPoints(width, height);
      const headlineEl = parent.querySelector(".hero-headline") as HTMLElement | null;
      const headlineRect = headlineEl ? headlineEl.getBoundingClientRect() : null;
      const parentRect = parent.getBoundingClientRect();

      const guardBox = headlineRect
        ? {
            left: headlineRect.left - parentRect.left - 24,
            top: headlineRect.top - parentRect.top - 24,
            right: headlineRect.right - parentRect.left + 24,
            bottom: headlineRect.bottom - parentRect.top + 24,
          }
        : null;

      const nextParticles: Particle[] = [];

      // 1. Word silhouette particles clustering over the accent <em> word
      const maxWordParticles = Math.min(wordPoints.length, 900);
      const stride = wordPoints.length > maxWordParticles ? wordPoints.length / maxWordParticles : 1;

      for (let i = 0; i < maxWordParticles; i++) {
        const pt = wordPoints[Math.floor(i * stride)];
        nextParticles.push({
          x: pt.x + (Math.random() - 0.5) * 48,
          y: pt.y + (Math.random() - 0.5) * 48,
          tx: pt.x,
          ty: pt.y,
          vx: 0,
          vy: 0,
          size: Math.random() < 0.7 ? 1.35 : 2.0,
          alpha: 0.45 + Math.random() * 0.5,
          phase: Math.random() * Math.PI * 2,
          speed: 0.008 + Math.random() * 0.015,
          isAccent: true,
          isWordParticle: true,
        });
      }

      // 2. Ambient spatial particles in the open canvas above/around the headline
      const ambientCount = width < 768 ? 90 : 180;
      for (let i = 0; i < ambientCount; i++) {
        const ax = Math.random() * width;
        let ay = Math.random() * height * 0.78;

        // Avoid cluttering directly behind the primary headline copy
        if (
          guardBox &&
          ax > guardBox.left &&
          ax < guardBox.right &&
          ay > guardBox.top &&
          ay < guardBox.bottom
        ) {
          ay = Math.random() * Math.max(40, guardBox.top);
        }

        const isAccent = Math.random() < 0.16;
        nextParticles.push({
          x: ax,
          y: ay,
          tx: ax,
          ty: ay,
          vx: 0,
          vy: 0,
          size: isAccent ? 1.5 : 1.15,
          alpha: isAccent ? 0.35 + Math.random() * 0.35 : 0.12 + Math.random() * 0.25,
          phase: Math.random() * Math.PI * 2,
          speed: 0.004 + Math.random() * 0.008,
          isAccent,
          isWordParticle: false,
        });
      }

      particles = nextParticles;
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

    let resizeTimer: ReturnType<typeof setTimeout> | null = null;
    const onResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(initParticles, 150);
    };

    // Wait for fonts to finish loading so <em> bounding box matches Archivo metrics
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        initParticles();
      });
    } else {
      initParticles();
    }

    parent.addEventListener("pointermove", onPointerMove, { passive: true });
    parent.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    let time = 0;
    const render = () => {
      time += 1;
      ctx.clearRect(0, 0, width, height);

      const dark = isDarkRef.current;
      const inkRgb = dark ? "245, 240, 235" : "23, 23, 23";
      const accentRgb = dark ? "255, 92, 40" : "229, 77, 29";
      const interactRadius = 110;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.phase += p.speed;

        const driftX = Math.cos(p.phase) * (p.isWordParticle ? 2.2 : 14);
        const driftY = Math.sin(p.phase * 0.85) * (p.isWordParticle ? 2.2 : 10);

        const homeX = p.tx + driftX;
        const homeY = p.ty + driftY;

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < interactRadius && dist > 0.1) {
            const force = ((interactRadius - dist) / interactRadius) * (p.isWordParticle ? 4.5 : 2.2);
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        const spring = p.isWordParticle ? 0.085 : 0.03;
        p.vx += (homeX - p.x) * spring;
        p.vy += (homeY - p.y) * spring;
        p.vx *= 0.84;
        p.vy *= 0.84;
        p.x += p.vx;
        p.y += p.vy;

        const flicker = 0.8 + 0.2 * Math.sin(time * 0.03 + p.phase);
        ctx.fillStyle = `rgba(${p.isAccent ? accentRgb : inkRgb}, ${(p.alpha * flicker).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationId);
      if (resizeTimer) clearTimeout(resizeTimer);
      parent.removeEventListener("pointermove", onPointerMove);
      parent.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
