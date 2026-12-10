"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";

type Tone = "light" | "dark" | "coral";

const arrowTone: Record<Tone, string> = {
  light: "border-navy/20 text-navy hover:border-navy disabled:opacity-30",
  dark: "border-offwhite/30 text-offwhite hover:border-offwhite disabled:opacity-30",
  coral: "border-navy/30 text-navy hover:border-navy disabled:opacity-30",
};
const dotTone: Record<Tone, [string, string]> = {
  light: ["bg-navy", "bg-navy/20"],
  dark: ["bg-teal", "bg-offwhite/25"],
  coral: ["bg-navy", "bg-navy/25"],
};

/**
 * Instagram-style swipe row. Native scroll-snap does the swiping (so it feels
 * right on every phone); this adds arrows on larger screens, a position
 * indicator, and hides both when everything already fits.
 * Cards are server-rendered children, so they're in the page source.
 */
export default function Carousel({ label, tone = "light", children }: { label: string; tone?: Tone; children: ReactNode }) {
  const row = useRef<HTMLUListElement>(null);
  const count = Children.count(children);
  const [index, setIndex] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false, fits: false });

  const measure = useCallback(() => {
    const el = row.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const step = first ? first.offsetWidth + 16 : el.clientWidth;
    const max = el.scrollWidth - el.clientWidth;
    // RTL pages report negative scrollLeft.
    const x = Math.abs(el.scrollLeft);
    setIndex(Math.min(count - 1, Math.round(x / step)));
    setEdges({ start: x < 4, end: x > max - 4, fits: max < 4 });
  }, [count]);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    measure();
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", onScroll);
      ro.disconnect();
    };
  }, [measure]);

  const go = (dir: 1 | -1) => {
    const el = row.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    const rtl = getComputedStyle(el).direction === "rtl" ? -1 : 1;
    el.scrollBy({ left: dir * rtl * (first.offsetWidth + 16), behavior: "smooth" });
  };

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <ul ref={row} className="snap-row -mx-4 px-4 pb-1 sm:-mx-6 sm:px-6" tabIndex={0} aria-label={`${label}: swipe or scroll sideways`}>
        {children}
      </ul>
      {!edges.fits && count > 1 && (
        <div className="mt-5 flex items-center justify-between gap-4">
          <div aria-hidden="true" className="flex items-center gap-1.5">
            {Array.from({ length: count }, (_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ease-[var(--ease-out)] ${
                  i === index ? `w-6 ${dotTone[tone][0]}` : `w-1.5 ${dotTone[tone][1]}`
                }`}
              />
            ))}
          </div>
          <div className="hidden gap-2 sm:flex">
            <button
              type="button"
              onClick={() => go(-1)}
              disabled={edges.start}
              aria-label="Previous"
              className={`press flex h-11 w-11 items-center justify-center rounded-full border-2 ${arrowTone[tone]}`}
            >
              <span aria-hidden="true" className="rtl:-scale-x-100">←</span>
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              disabled={edges.end}
              aria-label="Next"
              className={`press flex h-11 w-11 items-center justify-center rounded-full border-2 ${arrowTone[tone]}`}
            >
              <span aria-hidden="true" className="rtl:-scale-x-100">→</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
