"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number; // 1 → 0
  size: number;
  cyan: boolean;
}

const MAX_PARTICLES = 150;

/**
 * Canvas cursor trail: a bright comet glow that chases the pointer plus
 * additive sparkles along the path. Runs in one rAF loop with zero React
 * re-renders, so it stays smooth alongside the other animations.
 */
export default function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let running = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = { x: -200, y: -200, active: false };
    const particles: Particle[] = [];

    function resize() {
      if (!canvas) return;
      canvas.width = Math.floor(innerWidth * dpr);
      canvas.height = Math.floor(innerHeight * dpr);
      canvas.style.width = `${innerWidth}px`;
      canvas.style.height = `${innerHeight}px`;
    }
    resize();

    function spawn(x: number, y: number, count: number) {
      for (let i = 0; i < count; i++) {
        if (particles.length >= MAX_PARTICLES) particles.shift();
        particles.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.8 + 0.35,
          life: 1,
          size: 2.4 + Math.random() * 3.4,
          cyan: Math.random() > 0.5,
        });
      }
    }

    function onMove(e: PointerEvent) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      spawn(e.clientX, e.clientY, 4);
    }

    function onScroll() {
      if (mouse.active) spawn(mouse.x, mouse.y, 2);
    }

    function onVisibility() {
      running = document.visibilityState === "visible";
      if (running) raf = requestAnimationFrame(frame);
      else cancelAnimationFrame(raf);
    }

    function frame() {
      if (!running || !ctx || !canvas) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, innerWidth, innerHeight);

      const isLight = document.documentElement.classList.contains("light");
      // Additive blending makes the sparkles pop on dark; normal on light
      ctx.globalCompositeOperation = isLight ? "source-over" : "lighter";

      // Sparkles only — pink/purple sprinkle trailing the cursor
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life -= 0.016;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        p.x += p.vx;
        p.y += p.vy;

        const a = p.life * (isLight ? 0.8 : 0.9);
        // p.cyan toggles between the two sprinkle hues: amber / teal
        const color = p.cyan
          ? isLight
            ? `rgba(180, 83, 9, ${a})`
            : `rgba(251, 191, 36, ${a})`
          : isLight
            ? `rgba(13, 148, 136, ${a})`
            : `rgba(94, 234, 212, ${a})`;

        const r = p.size * p.life;
        const pg = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3);
        pg.addColorStop(0, color);
        pg.addColorStop(1, color.replace(/[\d.]+\)$/, "0)"));
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 3, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(frame);
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-40 hidden md:block"
    />
  );
}
