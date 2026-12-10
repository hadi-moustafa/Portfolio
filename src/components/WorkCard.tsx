import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import type { CaseStudy } from "@/lib/content";

/** Branded cover for work with no screenshots yet: navy, dot grid, the dictionary-card motif. */
function TextCover({ word, phonetic, definition, tag }: NonNullable<CaseStudy["textCover"]>) {
  return (
    <div className="dot-grid-dark flex h-full w-full flex-col justify-between bg-navy p-5 text-offwhite sm:p-6">
      <span aria-hidden="true" className="h-7" />
      <div className="rounded-lg bg-offwhite p-4 text-navy transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-rotate-2">
        <p className="font-display text-3xl font-bold">{word}</p>
        <p className="text-sm text-muted">{phonetic} · v.</p>
        <p className="mt-3 text-[0.95rem] leading-snug">— {definition}</p>
      </div>
      <div className="flex flex-col gap-0.5">
        <span className="font-display text-[0.7rem] font-semibold tracking-[0.14em] text-teal uppercase">{tag}</span>
        <span className="font-display text-lg font-medium">
          se.hadi<span className="text-teal">/</span>
        </span>
      </div>
    </div>
  );
}

/**
 * A 4:5 post-style card for the chapter carousels. Tapping it slides forward
 * into the case study, and the card morphs into the page (shared view-transition name).
 */
export default function WorkCard({ p }: { p: CaseStudy }) {
  const stat = p.stats[0];
  return (
    <li className="flex">
      <Link
        href={`/work/${p.slug}`}
        transitionTypes={["nav-forward"]}
        data-track="case_study"
        className="press lift group flex w-full flex-col"
      >
        <ViewTransition name={`work-${p.slug}`} share="morph">
          <article className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-line bg-surface text-charcoal">
            <div className="relative aspect-[4/5] overflow-hidden border-b border-line bg-offwhite">
              {p.cover ? (
                <Image
                  src={p.cover.src}
                  alt={p.cover.alt}
                  width={p.cover.w}
                  height={p.cover.h}
                  sizes="(min-width: 640px) 320px, 78vw"
                  className={`h-full w-full transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.03] ${
                    p.cover.fit === "contain" ? "object-contain p-3" : "object-cover object-top"
                  }`}
                />
              ) : p.textCover ? (
                <TextCover {...p.textCover} />
              ) : null}
              {p.status && (
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-1 font-display text-xs font-semibold text-navy">
                  <span className="h-1.5 w-1.5 rounded-full bg-coral animate-[pulse-dot_2s_infinite]" aria-hidden="true" />
                  {p.status}
                </span>
              )}
            </div>
            <div className="flex flex-1 flex-col p-4 sm:p-5">
              <p className="eyebrow !text-[0.7rem]">{p.label}</p>
              <h3 className="mt-1.5 font-display text-lg leading-snug font-bold text-navy">{p.name}</h3>
              {stat && (
                <p className="mt-2 text-[0.95rem]">
                  <strong className="font-display font-bold text-navy tabular-nums">{stat.value}</strong> {stat.label}
                </p>
              )}
              <span className="mt-auto inline-flex items-center gap-1 pt-3 text-[0.95rem] font-semibold text-teal-ink">
                Read the case study
                <span aria-hidden="true" className="inline-block transition-transform duration-200 ease-[var(--ease-spring)] group-hover:translate-x-1">
                  →
                </span>
              </span>
            </div>
          </article>
        </ViewTransition>
      </Link>
    </li>
  );
}
