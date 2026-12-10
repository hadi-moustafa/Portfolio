import Image from "next/image";
import Link from "next/link";
import { pillarLinks } from "@/lib/links";
import { positioning } from "@/lib/positioning";
import { isPlaceholder, SHOW_PLACEHOLDERS } from "@/lib/placeholder";
import DotField from "./DotField";
import IspPhones from "./IspPhones";
import { btnSecondary, T, WhatsAppButton } from "./ui";

const trustIcons = [
  // phone call
  <path key="a" d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  // document with check
  <path key="b" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 14l2 2 4-4" />,
  // clock
  <path key="c" d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2" />,
];

/** A teal word with a hand-drawn underline that draws itself in. */
function Scribbled({ children, delay }: { children: string; delay: number }) {
  return (
    <span className="relative inline-block text-teal-ink">
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 12"
        preserveAspectRatio="none"
        className="scribble absolute -bottom-1 left-0 h-[0.28em] w-full overflow-visible text-teal"
      >
        <path
          d="M2 8 C 40 3, 90 3, 130 6 S 185 9, 198 4"
          pathLength={1}
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          style={{ animationDelay: `${delay}s` }}
        />
      </svg>
    </span>
  );
}

function Availability() {
  const { taking, month } = positioning.availability;
  const filled = !isPlaceholder(taking) && !isPlaceholder(month);
  return (
    <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal/50 bg-surface px-3 py-1.5 font-display text-xs font-semibold tracking-wider text-teal-ink">
      <span className="h-2 w-2 rounded-full bg-teal animate-[pulse-dot_2s_infinite]" />
      {filled ? (
        `TAKING ${taking} NEW PROJECTS IN ${month}`.toUpperCase()
      ) : (
        <>
          AVAILABLE FOR PROJECTS
          {SHOW_PLACEHOLDERS && <T className="normal-case tracking-normal">{`· Taking ${taking} in ${month}`}</T>}
        </>
      )}
    </span>
  );
}

export default function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <DotField introFrom="hero-title" />
      <div className="mx-auto w-full max-w-6xl px-4 pt-8 pb-16 sm:px-6 lg:pt-16 lg:pb-24">
        <div className="lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12">
          <div>
            <Availability />
            {/* The tagline, one beat per line. */}
            <h1
              id="hero-title"
              className="font-display text-[2.6rem] leading-[1.06] font-bold tracking-tight text-navy min-[400px]:text-5xl sm:text-6xl lg:text-[4.1rem]"
            >
              <span className="block">I build it.</span>
              <span className="block">
                I <Scribbled delay={0.5}>market it.</Scribbled>
              </span>
              <span className="block">I fix it.</span>
              <span className="block">
                I <Scribbled delay={0.8}>grow it.</Scribbled>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-charcoal sm:text-xl">{positioning.subheadline}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="hidden sm:contents">
                <WhatsAppButton />
              </div>
              <a href="#work" className={btnSecondary}>
                {positioning.secondaryCta}
              </a>
            </div>

            <ul className="mt-6 flex flex-col gap-2 text-[0.95rem] text-charcoal sm:flex-row sm:flex-wrap sm:gap-x-5">
              {positioning.trustRow.map((t, i) => (
                <li key={t} className="flex items-center gap-2">
                  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0 text-teal-ink" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {trustIcons[i]}
                  </svg>
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex items-center gap-3">
              <Image
                src="/images/hadi-headshot.webp"
                alt="Hadi Moustafa"
                width={800}
                height={1000}
                sizes="56px"
                className="h-14 w-14 rounded-full border-2 border-surface object-cover object-top"
              />
              <p className="text-[0.95rem] text-charcoal">
                {positioning.credibility}.{" "}
                <Link href="/about" className="font-semibold text-teal-ink underline underline-offset-4">
                  About me
                </Link>
              </p>
            </div>
          </div>

          <div className="relative lg:py-8">
            <IspPhones preload />
          </div>
        </div>

        {/* Jump to a chapter */}
        <nav aria-label="Chapters" className="mt-16 lg:mt-20">
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
            {pillarLinks.map((l, i) => (
              <li key={l.href}>
                <a
                  href={l.href.slice(1)}
                  className="press lift group flex min-h-16 items-center justify-between gap-2 rounded-xl border border-line bg-surface px-4 py-3 hover:border-navy"
                >
                  <span className="flex flex-col">
                    <span className="font-display text-xs font-semibold text-teal-ink tabular-nums">0{i + 1}</span>
                    <span className="font-display text-lg font-bold text-navy">{l.label}</span>
                  </span>
                  <span aria-hidden="true" className="text-xl text-teal-ink transition-transform duration-200 ease-[var(--ease-spring)] group-hover:translate-y-0.5">
                    ↓
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
