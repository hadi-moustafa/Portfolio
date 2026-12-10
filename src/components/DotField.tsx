"use client";

import { useEffect, useRef } from "react";

const GAP = 24; // matches the CSS .dot-grid spacing
const REACH = 130; // px around the pointer that light up
const RIPPLE_SPEED = 0.55; // px per ms
const RIPPLE_BAND = 46;
const RIPPLE_LIFE = 1400; // ms

type Ripple = { x: number; y: number; t0: number };

/**
 * Makes the page's dot grid react: dots near the pointer swell and turn teal,
 * and a tap/click sends a ripple through the grid. It draws only the lit dots,
 * on top of the static CSS grid, and only while something is moving.
 * Pure 2D canvas, no libraries. Off for prefers-reduced-motion.
 */
export default function DotField({ introFrom }: { introFrom?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let pointer: { x: number; y: number } | null = null;
    let energy = 0; // 0..1, fades the pointer glow in and out
    const ripples: Ripple[] = [];

    const resize = () => {
      const r = host.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      kick();
    };

    const frame = (now: number) => {
      raf = 0;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      energy += ((pointer ? 1 : 0) - energy) * 0.12;
      for (let i = ripples.length - 1; i >= 0; i--) if (now - ripples[i].t0 > RIPPLE_LIFE) ripples.splice(i, 1);

      // Align to the page-wide CSS grid (dots sit at 12 + 24n in document space).
      const rect = canvas.getBoundingClientRect();
      const ox = ((12 - (rect.left + window.scrollX)) % GAP + GAP) % GAP;
      const oy = ((12 - (rect.top + window.scrollY)) % GAP + GAP) % GAP;

      for (let y = oy; y < h; y += GAP) {
        for (let x = ox; x < w; x += GAP) {
          let k = 0;
          if (pointer && energy > 0.01) {
            const d = Math.hypot(x - pointer.x, y - pointer.y);
            if (d < REACH) k = Math.max(k, (1 - d / REACH) ** 2 * energy);
          }
          for (const r of ripples) {
            const age = now - r.t0;
            const ring = age * RIPPLE_SPEED;
            const off = Math.abs(Math.hypot(x - r.x, y - r.y) - ring);
            if (off < RIPPLE_BAND) k = Math.max(k, (1 - off / RIPPLE_BAND) * (1 - age / RIPPLE_LIFE));
          }
          if (k < 0.04) continue;
          ctx.globalAlpha = Math.min(1, 0.25 + k);
          ctx.fillStyle = k > 0.35 ? "#00C2CB" : "#00767C";
          ctx.beginPath();
          ctx.arc(x, y, 1 + k * 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      if (ripples.length > 0 || energy > 0.01 || pointer) kick();
    };

    function kick() {
      if (!raf) raf = requestAnimationFrame(frame);
    }

    const local = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return; // on touch, moving means scrolling
      pointer = local(e);
      kick();
    };
    const onLeave = () => {
      pointer = null;
      kick();
    };
    const onDown = (e: PointerEvent) => {
      ripples.push({ ...local(e), t0: performance.now() });
      if (ripples.length > 4) ripples.shift();
      kick();
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave, { passive: true });
    host.addEventListener("pointerdown", onDown, { passive: true });

    // One ripple on arrival, from the headline, to hint that the grid is alive.
    const intro = window.setTimeout(() => {
      const from = introFrom ? document.getElementById(introFrom) : null;
      const c = canvas.getBoundingClientRect();
      const t = from?.getBoundingClientRect();
      ripples.push({ x: t ? t.left - c.left + 8 : w * 0.2, y: t ? t.top - c.top + 8 : h * 0.3, t0: performance.now() });
      kick();
    }, 450);

    return () => {
      window.clearTimeout(intro);
      cancelAnimationFrame(raf);
      ro.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointerdown", onDown);
    };
  }, [introFrom]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" />;
}
