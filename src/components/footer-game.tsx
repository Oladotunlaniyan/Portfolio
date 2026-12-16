"use client";

import { useEffect, useRef, useState } from "react";

interface SpritePattern {
  dots: [number, number][];
  w: number;
  h: number;
}

function parseSprite(rows: string[]): SpritePattern {
  const h = rows.length;
  const w = rows[0].length;
  const dots: [number, number][] = [];
  rows.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      if (ch === "#") {
        dots.push([x - (w - 1) / 2, y - (h - 1) / 2]);
      }
    });
  });
  return { dots, w, h };
}

const DEFENDER_SPRITE = parseSprite([
  "....#....",
  "....#....",
  "...###...",
  "..#####..",
  "#########",
  "#.#####.#",
  "...###...",
  "..#####..",
  ".#..#..#.",
]);

const SCOUT_SPRITE = parseSprite([
  ".#.#.#.",
  "#######",
  ".#####.",
  "..###..",
  "..#.#..",
  "...#...",
]);

const BOSS_SPRITE = parseSprite([
  "#..###..#",
  "#########",
  ".#######.",
  "..#####..",
  "#.#####.#",
  "...###...",
  "...#.#...",
  "....#....",
]);

const BEST_SCORE_KEY = "laniyan-footer-best";
const ACCENT_RGB = "255,92,40"; // Matches #ff5c28 portfolio vermilion
const INK_RGB = "245,240,235"; // Matches #f5f0eb warm sand ink

function valleyFloorY(x: number, width: number, height: number): number {
  const edgeCurve = Math.min(1, Math.abs(x / width - 0.5) * 2) ** 1.5;
  return height - height * (0.1 + 0.8 * edgeCurve) * 0.72;
}

interface Invader {
  x: number;
  y: number;
  t: number;
  vy: number;
  spr: SpritePattern;
  scale: number;
  hp: number;
  max: number;
  flash: number;
}

interface Bolt {
  x: number;
  y: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

interface Shockwave {
  x: number;
  y: number;
  r: number;
  life: number;
  color: string;
}

interface SkyParticle {
  xFrac: number;
  yFrac: number;
  radius: number;
  alpha: number;
  speed: number;
  phase: number;
}

export default function FooterGame() {
  const skyCanvasRef = useRef<HTMLCanvasElement>(null);
  const gameCanvasRef = useRef<HTMLCanvasElement>(null);
  const bestScoreRef = useRef<number>(0);

  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);

  // Subtle valley horizon particle field
  useEffect(() => {
    const canvas = skyCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let running = false;

    const particles: SkyParticle[] = [];
    let seed = 1999;
    const nextRand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const count = 420;
    for (let i = 0; i < count; i++) {
      const xFrac = nextRand();
      const spread = Math.pow(nextRand(), 1.6);
      particles.push({
        xFrac,
        yFrac: spread,
        radius: 0.7 + nextRand() * 1.15,
        alpha: 0.14 + nextRand() * 0.45,
        speed: 0.35 + nextRand() * 0.7,
        phase: nextRand() * Math.PI * 2,
      });
    }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (!width || !height) return;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (now: number) => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      const t = prefersReduced ? 0 : now * 0.001;
      for (const p of particles) {
        const px = p.xFrac * width;
        const floor = valleyFloorY(px, width, height);
        const py = floor + p.yFrac * (height - floor);
        const driftX = prefersReduced ? 0 : Math.sin(t * p.speed + p.phase) * 2.2;
        const driftY = prefersReduced ? 0 : Math.cos(t * p.speed * 0.8 + p.phase) * 1.6;
        const flicker = prefersReduced ? 1 : 0.72 + 0.28 * Math.sin(t * 1.4 + p.phase);

        ctx.fillStyle = `rgba(${INK_RGB},${(p.alpha * flicker).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px + driftX, py + driftY, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (running && !prefersReduced) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const start = () => {
      if (prefersReduced) {
        drawFrame(0);
        return;
      }
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(rafId);
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (prefersReduced) drawFrame(0);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !document.hidden) start();
        else stop();
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  // Interactive Pixel-Dot Valley Defender Game
  useEffect(() => {
    const canvas = gameCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    try {
      const saved = Number(localStorage.getItem(BEST_SCORE_KEY) || "0");
      if (Number.isFinite(saved) && saved > 0) {
        bestScoreRef.current = saved;
      }
    } catch {
      // Ignore storage access errors
    }

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let lastTime = 0;
    let running = false;

    const invaders: Invader[] = [];
    const bolts: Bolt[] = [];
    const sparks: Spark[] = [];
    const shockwaves: Shockwave[] = [];

    let currentScore = 0;
    let spawnTimer = 500;
    let fireCooldown = 0;
    let bossCooldown = 0;
    let active = false;
    let pointerHovering = false;
    let touchActiveUntil = 0;

    const ship = { x: 0, y: 0, tx: 0, ty: 0 };

    const unitSize = () => Math.max(3, Math.min(4.5, width / 300));

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (!width || !height) return;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!ship.x) {
        ship.x = ship.tx = width / 2;
        ship.y = ship.ty = height * 0.78;
      } else {
        ship.tx = Math.min(width - 16, Math.max(16, ship.tx));
        ship.ty = Math.min(height - 16, Math.max(height * 0.3, ship.ty));
      }
    };

    const drawSprite = (
      spr: SpritePattern,
      x: number,
      y: number,
      scale: number,
      rgb: string,
      alpha: number
    ) => {
      const step = unitSize() * scale;
      ctx.fillStyle = `rgba(${rgb},${alpha})`;
      for (const [dx, dy] of spr.dots) {
        ctx.beginPath();
        ctx.arc(x + dx * step, y + dy * step, step * 0.36, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const level = () => Math.floor(currentScore / 6);

    const spawnInvader = () => {
      bossCooldown++;
      const isBoss = active && bossCooldown > 14 && Math.random() < 0.35;
      if (isBoss) bossCooldown = 0;

      const x = width * (0.18 + Math.random() * 0.64);
      invaders.push({
        x,
        y: -24,
        t: Math.random() * 6,
        vy: (isBoss ? 22 : 34 + Math.min(level(), 8) * 8) + Math.random() * 10,
        spr: isBoss ? BOSS_SPRITE : SCOUT_SPRITE,
        scale: isBoss ? 1.8 : 1,
        hp: isBoss ? 7 : 1,
        max: isBoss ? 7 : 1,
        flash: 0,
      });
    };

    const emitSparks = (
      x: number,
      y: number,
      color: string,
      count: number,
      speedScale = 1
    ) => {
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4;
        const speed = (40 + Math.random() * 90) * speedScale;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          color,
        });
      }
    };

    const hitRadius = (inv: Invader) => unitSize() * inv.scale * (inv.spr.w / 2 + 0.5);

    const tick = (now: number) => {
      if (!width || !height) {
        if (running) rafId = requestAnimationFrame(tick);
        return;
      }

      const dt = Math.min(0.05, (now - (lastTime || now)) / 1000);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      spawnTimer -= dt * 1000;
      if (spawnTimer <= 0) {
        spawnInvader();
        const baseInterval = active ? Math.max(450, 1700 - level() * 160) : 2300;
        spawnTimer = baseInterval * (0.7 + Math.random() * 0.6);
      }

      if (!pointerHovering && now > touchActiveUntil) {
        ship.tx = width / 2 + Math.sin(now / 1400) * width * 0.05;
        ship.ty = height * 0.78;
      }

      ship.x += (ship.tx - ship.x) * Math.min(1, dt * 9);
      ship.y += (ship.ty - ship.y) * Math.min(1, dt * 9);

      const bob = Math.sin(now / 380) * 1.5;
      const isFiring = pointerHovering || now < touchActiveUntil;

      fireCooldown -= dt;
      if (isFiring && fireCooldown <= 0) {
        const u = unitSize();
        const muzzleY = ship.y - u * 4.5;
        bolts.push(
          { x: ship.x, y: muzzleY },
          { x: ship.x - u * 3, y: muzzleY + u * 4 },
          { x: ship.x + u * 3, y: muzzleY + u * 4 }
        );
        fireCooldown = 0.14;
      }

      // Update & draw bolts
      for (let i = bolts.length - 1; i >= 0; i--) {
        const b = bolts[i];
        b.y -= 560 * dt;
        if (b.y < -10) {
          bolts.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(${ACCENT_RGB},0.95)`;
        ctx.beginPath();
        ctx.arc(b.x, b.y, 2.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(${ACCENT_RGB},0.28)`;
        ctx.beginPath();
        ctx.arc(b.x, b.y + 6, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update & draw invaders
      for (let i = invaders.length - 1; i >= 0; i--) {
        const inv = invaders[i];
        inv.t += dt;
        inv.x += Math.sin(inv.t * 1.3) * 22 * dt;
        inv.y += inv.vy * dt;
        inv.flash = Math.max(0, inv.flash - dt * 6);

        const radius = hitRadius(inv);
        for (let j = bolts.length - 1; j >= 0; j--) {
          const b = bolts[j];
          if (Math.abs(b.x - inv.x) < radius && Math.abs(b.y - inv.y) < radius) {
            bolts.splice(j, 1);
            inv.hp--;
            inv.flash = 1;
            emitSparks(b.x, b.y, ACCENT_RGB, 3, 0.5);
          }
        }

        if (inv.hp <= 0) {
          const isBoss = inv.max > 1;
          emitSparks(inv.x, inv.y, ACCENT_RGB, isBoss ? 26 : 12, isBoss ? 1.6 : 1);
          emitSparks(inv.x, inv.y, INK_RGB, isBoss ? 14 : 6, isBoss ? 1.6 : 1);
          shockwaves.push({
            x: inv.x,
            y: inv.y,
            r: radius * 0.6,
            life: 1,
            color: INK_RGB,
          });
          invaders.splice(i, 1);

          currentScore += isBoss ? 5 : 1;
          if (!active) active = true;
          setScore(currentScore);

          if (currentScore > bestScoreRef.current) {
            bestScoreRef.current = currentScore;
            setBestScore(currentScore);
            try {
              localStorage.setItem(BEST_SCORE_KEY, String(currentScore));
            } catch {
              // Ignore storage errors
            }
          } else if (bestScoreRef.current > 0) {
            setBestScore(bestScoreRef.current);
          }
          continue;
        }

        if (inv.y + radius * 0.6 >= valleyFloorY(inv.x, width, height)) {
          shockwaves.push({ x: inv.x, y: inv.y, r: 2, life: 1, color: ACCENT_RGB });
          emitSparks(inv.x, inv.y, ACCENT_RGB, 8);
          invaders.splice(i, 1);
          continue;
        }

        const rgb = inv.flash > 0 ? INK_RGB : active ? ACCENT_RGB : INK_RGB;
        const alpha = active ? 0.95 : 0.42;
        drawSprite(inv.spr, inv.x, inv.y, inv.scale, rgb, alpha);
      }

      // Ship thruster glow & body
      const u = unitSize();
      ctx.fillStyle = `rgba(${ACCENT_RGB},${isFiring ? 0.42 : 0.18})`;
      ctx.beginPath();
      ctx.arc(ship.x, ship.y + u * 5 + bob, u * (isFiring ? 2.2 : 1.4), 0, Math.PI * 2);
      ctx.fill();
      drawSprite(
        DEFENDER_SPRITE,
        ship.x,
        ship.y + bob,
        1,
        INK_RGB,
        active || pointerHovering ? 0.95 : 0.65
      );

      // Update & draw sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life -= dt * 2;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vy += 120 * dt;
        ctx.fillStyle = `rgba(${s.color},${s.life})`;
        ctx.fillRect(s.x - 1.5, s.y - 1.5, 3, 3);
      }

      // Update & draw shockwaves
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const w = shockwaves[i];
        w.life -= dt * 2.4;
        if (w.life <= 0) {
          shockwaves.splice(i, 1);
          continue;
        }
        w.r += dt * 70;
        ctx.strokeStyle = `rgba(${w.color},${w.life * 0.8})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (running) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const start = () => {
      if (prefersReduced) {
        if (width && height) {
          ctx.clearRect(0, 0, width, height);
          drawSprite(DEFENDER_SPRITE, width / 2, height * 0.78, 1, INK_RGB, 0.55);
        }
        return;
      }
      if (!running) {
        running = true;
        lastTime = 0;
        rafId = requestAnimationFrame(tick);
      }
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(rafId);
    };

    const localCoords = (e: PointerEvent): [number, number] => {
      const rect = canvas.getBoundingClientRect();
      return [
        Math.max(16, Math.min(width - 16, e.clientX - rect.left)),
        Math.max(height * 0.3, Math.min(height - 18, e.clientY - rect.top)),
      ];
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        pointerHovering = true;
        [ship.tx, ship.ty] = localCoords(e);
      } else if (e.buttons > 0) {
        [ship.tx, ship.ty] = localCoords(e);
        touchActiveUntil = performance.now() + 1800;
      }
    };

    const onPointerLeave = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        pointerHovering = false;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      [ship.tx, ship.ty] = localCoords(e);
      if (e.pointerType !== "mouse") {
        touchActiveUntil = performance.now() + 1800;
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !document.hidden) start();
        else stop();
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("pointerdown", onPointerDown);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <div className="relative w-full h-[260px] sm:h-[320px] lg:h-[360px] overflow-hidden select-none">
      {/* Subtle valley silhouette particle backdrop */}
      <canvas
        ref={skyCanvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-60"
      />

      {/* Interactive pixel-dot defender canvas */}
      <canvas
        ref={gameCanvasRef}
        aria-label="Interactive footer defender mini-game: move pointer or tap to defend"
        className="absolute inset-0 w-full h-full block touch-manipulation cursor-none"
      />

      {/* Quiet centered HUD */}
      <p
        aria-live="polite"
        className={`pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] uppercase tracking-[0.14em] font-medium tabular-nums transition-all duration-500 ${
          score > 0
            ? "text-[#f5f0eb]/80 opacity-100 translate-y-0"
            : "text-[#f5f0eb]/35 opacity-100 translate-y-0"
        }`}
      >
        {score > 0 ? (
          <>
            <span>{score} defended</span>
            {bestScore > score ? (
              <span className="text-[#f5f0eb]/50"> · best {bestScore}</span>
            ) : null}
          </>
        ) : (
          <span>Move cursor or tap to defend</span>
        )}
      </p>
    </div>
  );
}
