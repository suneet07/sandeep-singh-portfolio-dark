"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const GLYPHS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

const BLUE = { r: 56, g: 178, b: 246 };
const ASH = { r: 118, g: 124, b: 134 };
const MIST = { r: 186, g: 194, b: 204 };
const FADE_MS = 900;

type TrailPoint = { x: number; y: number; t: number };
type Spark = { index: number; born: number; life: number };

function glyph() {
  return GLYPHS[(Math.random() * GLYPHS.length) | 0];
}

function mix(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export default function MatrixTrailHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const sectionElement = sectionRef.current;
    const canvasElement = canvasRef.current;
    if (!sectionElement || !canvasElement) return;
    const section: HTMLElement = sectionElement;
    const canvas: HTMLCanvasElement = canvasElement;
    const context = canvas.getContext("2d", { alpha: false });
    if (!context) return;
    const ctx = context;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motionQuery.matches || reduce === true;

    let cols = 0;
    let rows = 0;
    let cellW = 16;
    let cellH = 18;
    let fontSize = 14;
    let radius = 56;
    let width = 0;
    let height = 0;
    let chars: string[] = [];
    let shade: Float32Array = new Float32Array();
    let heads: Float32Array = new Float32Array();
    let speeds: Float32Array = new Float32Array();
    let trails: Float32Array = new Float32Array();
    let sparks: Spark[] = [];
    const points: TrailPoint[] = [];
    let raf = 0;
    let last = performance.now();
    let visible = true;

    function layout() {
      const rect = section.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const small = width < 720;
      fontSize = small ? 12 : 14;
      cellW = small ? 15 : 17;
      cellH = small ? 17 : 19;
      radius = small ? 42 : 56;
      cols = Math.max(8, Math.ceil(width / cellW));
      rows = Math.max(8, Math.ceil(height / cellH));
      cellW = width / cols;
      cellH = height / rows;

      const count = cols * rows;
      chars = new Array(count);
      shade = new Float32Array(count);
      for (let i = 0; i < count; i += 1) {
        chars[i] = glyph();
        shade[i] = 0.34 + Math.random() * 0.28;
      }

      heads = new Float32Array(cols);
      speeds = new Float32Array(cols);
      trails = new Float32Array(cols);
      for (let c = 0; c < cols; c += 1) {
        heads[c] = Math.random() * rows;
        speeds[c] = (small ? 1.6 : 2.1) + Math.random() * (small ? 3.2 : 4.4);
        trails[c] = 7 + Math.random() * 11;
      }

      const sparkCount = Math.max(6, Math.round(count * (small ? 0.006 : 0.009)));
      sparks = Array.from({ length: sparkCount }, () => ({
        index: (Math.random() * count) | 0,
        born: performance.now(),
        life: 1400 + Math.random() * 1800,
      }));

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const family =
        getComputedStyle(document.documentElement)
          .getPropertyValue("--font-geist-mono")
          .trim() || "ui-monospace";
      ctx.font = `${fontSize}px ${family}, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
      ctx.textBaseline = "middle";
      ctx.textAlign = "center";
    }

    function paint(now: number) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!reduced) {
        for (let c = 0; c < cols; c += 1) {
          const previous = heads[c];
          heads[c] += speeds[c] * dt;
          const crossed = Math.floor(heads[c]);
          if (crossed !== Math.floor(previous) && crossed >= 0 && crossed < rows) {
            const index = crossed * cols + c;
            if (Math.random() < 0.85) chars[index] = glyph();
          }
          if (heads[c] > rows + trails[c]) {
            heads[c] = -Math.random() * 6;
            speeds[c] = 1.8 + Math.random() * 4.6;
            trails[c] = 7 + Math.random() * 11;
          }
        }

        const scramble = Math.max(1, Math.round(cols * 0.35));
        for (let n = 0; n < scramble; n += 1) {
          const index = (Math.random() * chars.length) | 0;
          chars[index] = glyph();
        }

        for (const spark of sparks) {
          if (now - spark.born > spark.life) {
            spark.index = (Math.random() * chars.length) | 0;
            spark.born = now;
            spark.life = 1400 + Math.random() * 1800;
            chars[spark.index] = glyph();
          }
        }
      }

      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, width, height);

      for (let i = points.length - 1; i >= 0; i -= 1) {
        if (now - points[i].t >= FADE_MS) points.splice(i, 1);
      }

      const glow = new Float32Array(chars.length);
      for (let p = 0; p < points.length; p += 1) {
        const point = points[p];
        const age = 1 - (now - point.t) / FADE_MS;
        if (age <= 0) continue;
        const c0 = Math.max(0, Math.floor((point.x - radius) / cellW));
        const c1 = Math.min(cols - 1, Math.ceil((point.x + radius) / cellW));
        const r0 = Math.max(0, Math.floor((point.y - radius) / cellH));
        const r1 = Math.min(rows - 1, Math.ceil((point.y + radius) / cellH));
        for (let r = r0; r <= r1; r += 1) {
          for (let c = c0; c <= c1; c += 1) {
            const x = c * cellW + cellW * 0.5;
            const y = r * cellH + cellH * 0.5;
            const dist = Math.hypot(x - point.x, y - point.y);
            if (dist >= radius) continue;
            const falloff = ((1 - dist / radius) ** 1.7) * age;
            const index = r * cols + c;
            if (falloff > glow[index]) glow[index] = falloff;
          }
        }
      }

      const sparkGlow = new Float32Array(chars.length);
      if (!reduced) {
        for (let s = 0; s < sparks.length; s += 1) {
          const spark = sparks[s];
          const progress = (now - spark.born) / spark.life;
          if (progress >= 0 && progress <= 1) {
            sparkGlow[spark.index] = Math.sin(progress * Math.PI);
          }
        }
      }

      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const index = r * cols + c;
          const x = c * cellW + cellW * 0.5;
          const y = r * cellH + cellH * 0.5;
          const hot = Math.min(1, glow[index]);
          const spark = sparkGlow[index];

          const behind = heads[c] - r;
          let rain = 0;
          if (!reduced && behind >= 0 && behind < trails[c]) {
            rain = (1 - behind / trails[c]) ** 1.35;
          }

          const tint = Math.max(hot, spark * 0.9);
          const red = mix(mix(ASH.r, MIST.r, rain * 0.65), mix(BLUE.r, 232, hot), tint);
          const green = mix(mix(ASH.g, MIST.g, rain * 0.65), mix(BLUE.g, 244, hot), tint);
          const blue = mix(mix(ASH.b, MIST.b, rain * 0.65), mix(BLUE.b, 255, hot), tint);
          const alpha = Math.min(
            1,
            shade[index] * 0.62 + rain * 0.38 + spark * 0.55 + hot * 0.72,
          );

          if (alpha < 0.04) continue;
          ctx.fillStyle = `rgba(${red | 0}, ${green | 0}, ${blue | 0}, ${alpha})`;
          ctx.fillText(chars[index], x, y + fontSize * 0.06);
        }
      }
    }

    function frame(now: number) {
      paint(now);
      if (!reduced && visible) raf = window.requestAnimationFrame(frame);
      else raf = 0;
    }

    function start() {
      if (raf || reduced || !visible) return;
      last = performance.now();
      raf = window.requestAnimationFrame(frame);
    }

    function stop() {
      if (!raf) return;
      window.cancelAnimationFrame(raf);
      raf = 0;
    }

    function localPoint(event: PointerEvent) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        inside:
          event.clientX >= rect.left &&
          event.clientX <= rect.right &&
          event.clientY >= rect.top &&
          event.clientY <= rect.bottom,
      };
    }

    function onPointerMove(event: PointerEvent) {
      if (reduced) return;
      const point = localPoint(event);
      if (!point.inside) return;
      const now = performance.now();
      const lastPoint = points[points.length - 1];
      if (lastPoint) {
        const dx = point.x - lastPoint.x;
        const dy = point.y - lastPoint.y;
        const dist = Math.hypot(dx, dy);
        const steps = Math.min(12, Math.floor(dist / 8));
        for (let i = 1; i <= steps; i += 1) {
          points.push({
            x: lastPoint.x + (dx * i) / (steps + 1),
            y: lastPoint.y + (dy * i) / (steps + 1),
            t: now,
          });
        }
      }
      points.push({ x: point.x, y: point.y, t: now });
      if (points.length > 64) points.splice(0, points.length - 64);
    }

    function onPointerDown(event: PointerEvent) {
      onPointerMove(event);
    }

    function onResize() {
      layout();
      paint(performance.now());
      start();
    }

    layout();
    paint(performance.now());
    start();

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(section);

    const intersection = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { threshold: 0.05 },
    );
    intersection.observe(section);

    function onMotionChange() {
      reduced = motionQuery.matches || reduce === true;
      if (reduced) {
        stop();
        paint(performance.now());
      } else {
        start();
      }
    }

    function onVisibility() {
      if (document.hidden) stop();
      else start();
    }

    section.addEventListener("pointermove", onPointerMove);
    section.addEventListener("pointerdown", onPointerDown);
    motionQuery.addEventListener("change", onMotionChange);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      resizeObserver.disconnect();
      intersection.disconnect();
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerdown", onPointerDown);
      motionQuery.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduce]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative isolate h-[clamp(240px,50svh,480px)] w-full overflow-hidden bg-black"
      style={{ touchAction: "pan-y" }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.62)_0%,rgba(0,0,0,0.18)_46%,transparent_70%)]"
      />
    </section>
  );
}
