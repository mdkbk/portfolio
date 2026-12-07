"use client";

import { useEffect, useRef } from "react";

type P = { x: number; y: number; hx: number; hy: number; vx: number; vy: number; c: string };

/**
 * Draws a word as a cloud of points. Move the pointer through it and the points
 * scatter, then settle back. Decorative: the real heading is plain text for screen readers.
 */
export default function ParticleName({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const colors = ["#3e2a20", "#3e2a20", "#3e2a20", "#9c6b4e", "#c79a74"];
    let particles: P[] = [];
    let w = 0, h = 0, dpr = 1, raf = 0, alive = true;
    const pointer = { x: -9999, y: -9999 };

    function build() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Draw the word offscreen, then sample its pixels.
      const off = document.createElement("canvas");
      off.width = w; off.height = h;
      const o = off.getContext("2d")!;
      let size = h * 0.9;
      o.font = `800 ${size}px "Bricolage Grotesque Variable", sans-serif`;
      const measured = o.measureText(text).width;
      if (measured > w * 0.96) size *= (w * 0.96) / measured;
      o.font = `800 ${size}px "Bricolage Grotesque Variable", sans-serif`;
      o.textBaseline = "middle";
      o.fillText(text, 0, h * 0.52);

      const data = o.getImageData(0, 0, w, h).data;
      const gap = w < 600 ? 4 : 5;
      const next: P[] = [];
      for (let y = 0; y < h; y += gap) {
        for (let x = 0; x < w; x += gap) {
          if (data[(y * w + x) * 4 + 3] > 128) {
            const old = particles[next.length];
            next.push({
              x: old?.x ?? Math.random() * w, y: old?.y ?? Math.random() * h,
              hx: x, hy: y, vx: 0, vy: 0,
              c: colors[(Math.random() * colors.length) | 0],
            });
          }
        }
      }
      particles = next;
      if (reduced) for (const p of particles) { p.x = p.hx; p.y = p.hy; }
    }

    function frame() {
      ctx.clearRect(0, 0, w, h);
      const r = w < 600 ? 1.6 : 2;
      const reach = Math.max(70, w * 0.08);
      for (const p of particles) {
        if (!reduced) {
          const dx = p.x - pointer.x, dy = p.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < reach * reach) {
            const d = Math.sqrt(d2) || 1;
            const f = (1 - d / reach) * 6;
            p.vx += (dx / d) * f; p.vy += (dy / d) * f;
          }
          p.vx += (p.hx - p.x) * 0.045; p.vy += (p.hy - p.y) * 0.045;
          p.vx *= 0.82; p.vy *= 0.82;
          p.x += p.vx; p.y += p.vy;
        }
        ctx.fillStyle = p.c;
        ctx.fillRect(p.x - r / 2, p.y - r / 2, r, r);
      }
      if (!reduced && alive) raf = requestAnimationFrame(frame);
    }

    function move(e: PointerEvent) {
      const b = canvas.getBoundingClientRect();
      pointer.x = e.clientX - b.left; pointer.y = e.clientY - b.top;
    }
    function leave() { pointer.x = pointer.y = -9999; }
    let releaseTimer = 0;
    function down(e: PointerEvent) {
      move(e);
      window.clearTimeout(releaseTimer);
      if (e.pointerType === "mouse") return;
      // A tap kicks the nearby points outward so touch screens get the effect too.
      const burst = Math.max(90, w * 0.12);
      for (const p of particles) {
        const dx = p.x - pointer.x, dy = p.y - pointer.y;
        const d = Math.sqrt(dx * dx + dy * dy) || 1;
        if (d < burst) { const f = (1 - d / burst) * 18; p.vx += (dx / d) * f; p.vy += (dy / d) * f; }
      }
    }
    function up(e: PointerEvent) {
      if (e.pointerType === "mouse") return;
      releaseTimer = window.setTimeout(leave, 120);
    }

    const ro = new ResizeObserver(() => { build(); if (reduced) frame(); });
    document.fonts.load('800 100px "Bricolage Grotesque Variable"').finally(() => {
      if (!alive) return;
      build();
      ro.observe(canvas);
      frame();
    });
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    return () => {
      window.clearTimeout(releaseTimer);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, [text]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
