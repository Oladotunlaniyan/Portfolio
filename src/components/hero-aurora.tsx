"use client";

import { useEffect, useRef, useState } from "react";

const VERTEX_SHADER = `
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uMouseStr;
  uniform float uIntensity;
  uniform vec2 uRes;
  uniform vec2 uMouse;
  uniform vec3 uAccent;
  uniform vec3 uCool;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    float aspect = uRes.x / max(uRes.y, 1.0);
    vec2 uv = vUv;
    vec2 auv = vec2(uv.x * aspect, uv.y);
    vec2 amouse = vec2(uMouse.x * aspect, uMouse.y);

    float t = uTime * 0.06;
    float scale = 2.2;

    float md = distance(auv, amouse);
    float mInf = smoothstep(0.5, 0.0, md) * uMouseStr;
    vec2 warp = (amouse - auv) * mInf * 0.35;

    vec2 base = auv * scale + warp;
    vec2 q = vec2(
      fbm(base + vec2(0.0, 0.0) + t),
      fbm(base + vec2(5.2, 1.3) + t * 1.1)
    );
    vec2 r = vec2(
      fbm(base + 2.0 * q + vec2(1.7, 9.2) - t * 0.8),
      fbm(base + 2.0 * q + vec2(8.3, 2.8) + t * 0.6)
    );

    float n = fbm(base + 3.0 * r);
    float tone = fbm(base * 0.7 + r);

    vec3 col = mix(uCool, uAccent, smoothstep(0.35, 0.8, tone));
    float bands = smoothstep(0.42, 0.95, n);
    float alpha = bands * uIntensity;
    alpha += mInf * uIntensity * 0.7;
    col = mix(col, uAccent, mInf * 0.5);

    float edge = smoothstep(0.0, 0.22, uv.x)
      * smoothstep(1.0, 0.78, uv.x)
      * smoothstep(0.0, 0.10, uv.y)
      * smoothstep(1.0, 0.62, uv.y);
    alpha *= edge;

    float g = (hash(uv * uRes + uTime) - 0.5) * 0.05;
    col += g;
    alpha += g * 0.4;

    gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function HeroAurora() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const root = containerRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      powerPreference: "low-power",
      premultipliedAlpha: false,
    });

    if (!gl) {
      setFallback(true);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setFallback(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setFallback(true);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      setFallback(true);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const uTime = gl.getUniformLocation(program, "uTime");
    const uMouseStr = gl.getUniformLocation(program, "uMouseStr");
    const uIntensity = gl.getUniformLocation(program, "uIntensity");
    const uRes = gl.getUniformLocation(program, "uRes");
    const uMouse = gl.getUniformLocation(program, "uMouse");
    const uAccent = gl.getUniformLocation(program, "uAccent");
    const uCool = gl.getUniformLocation(program, "uCool");

    const isDark = () => document.documentElement.classList.contains("dark");

    const syncThemeUniforms = () => {
      if (isDark()) {
        // #ff5c28 accent + deep cool slate-blue companion
        gl.uniform3f(uAccent, 1.0, 92 / 255, 40 / 255);
        gl.uniform3f(uCool, 0.1, 0.38, 0.52);
        gl.uniform1f(uIntensity, 0.38);
      } else {
        // #e54d1d accent + soft cool blue-slate companion
        gl.uniform3f(uAccent, 229 / 255, 77 / 255, 29 / 255);
        gl.uniform3f(uCool, 0.52, 0.6, 0.8);
        gl.uniform1f(uIntensity, 0.17);
      }
    };

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const w = root.clientWidth;
      const h = root.clientHeight;
      if (!w || !h) return;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };

    let time = prefersReduced ? 12 : 0;
    let mouseStr = 0;
    const targetMouse = { x: 0.5, y: 0.5 };
    const mouse = { x: 0.5, y: 0.5 };

    const draw = () => {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uTime, time);
      gl.uniform1f(uMouseStr, mouseStr);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    syncThemeUniforms();
    resize();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (prefersReduced) draw();
    });
    resizeObserver.observe(root);

    const themeObserver = new MutationObserver(() => {
      syncThemeUniforms();
      if (prefersReduced) draw();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    if (prefersReduced) {
      draw();
      return () => {
        resizeObserver.disconnect();
        themeObserver.disconnect();
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
      };
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetMouse.x = (e.clientX - rect.left) / rect.width;
      targetMouse.y = 1 - (e.clientY - rect.top) / rect.height;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let isVisible = true;
    const intersectionObserver = new IntersectionObserver((entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
    });
    intersectionObserver.observe(root);

    const onVisibilityChange = () => {
      isVisible = document.visibilityState === "visible";
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!isVisible) return;
      time += dt;
      mouse.x += (targetMouse.x - mouse.x) * 0.06;
      mouse.y += (targetMouse.y - mouse.y) * 0.06;
      mouseStr += (0.9 - mouseStr) * 0.04;
      draw();
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {fallback ? (
        <div className="h-full w-full bg-[radial-gradient(65%_75%_at_75%_25%,rgba(229,77,29,0.14),transparent_65%),radial-gradient(55%_65%_at_20%_80%,rgba(133,153,204,0.16),transparent_70%)] dark:bg-[radial-gradient(65%_75%_at_75%_25%,rgba(255,92,40,0.22),transparent_65%),radial-gradient(55%_65%_at_20%_80%,rgba(26,97,133,0.28),transparent_70%)]" />
      ) : (
        <canvas ref={canvasRef} className="block h-full w-full" />
      )}
    </div>
  );
}
