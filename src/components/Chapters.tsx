import Link from "next/link";
import { caseStudies, chapters, responseTime, services, type ChapterId, type Service } from "@/lib/content";
import Carousel from "./Carousel";
import Reveal from "./Reveal";
import ServiceIcon from "./ServiceIcon";
import WorkCard from "./WorkCard";
import { T, WhatsAppButton } from "./ui";

/**
 * Colour per chapter, straight from the Instagram post system:
 * dev = navy/off-white/teal, marketing = coral/navy, showcase = off-white + dot grid,
 * results = white cards.
 */
const tones: Record<
  ChapterId,
  {
    section: string;
    carousel: "light" | "dark" | "coral";
    eyebrow: string;
    title: string;
    accent: string;
    /** Headline verb style; defaults to `accent`. */
    mark?: string;
    body: string;
    row: string;
    rowMuted: string;
    link: string;
    dict: string;
    dictMuted: string;
  }
> = {
  build: {
    section: "on-dark dot-grid-dark bg-navy text-offwhite",
    carousel: "dark",
    eyebrow: "!text-teal",
    title: "text-offwhite",
    accent: "text-teal",
    body: "text-offwhite/85",
    row: "border-offwhite/15 bg-offwhite/[0.04]",
    rowMuted: "text-offwhite/75",
    link: "text-teal",
    dict: "bg-offwhite text-navy",
    dictMuted: "text-muted",
  },
  market: {
    section: "on-coral bg-coral text-navy",
    carousel: "coral",
    eyebrow: "!text-navy",
    title: "text-navy",
    accent: "text-navy",
    // Off-white on coral is too faint for text, so the verb sits on an off-white tag instead.
    mark: "rounded-lg bg-offwhite px-2 text-navy",
    body: "text-navy",
    row: "border-navy/20 bg-navy/[0.06]",
    rowMuted: "text-navy/85",
    link: "text-navy underline",
    dict: "bg-navy text-offwhite",
    dictMuted: "text-offwhite/70",
  },
  fix: {
    section: "border-y border-line",
    carousel: "light",
    eyebrow: "",
    title: "text-navy",
    accent: "text-teal-ink",
    body: "",
    row: "border-line bg-surface",
    rowMuted: "text-charcoal",
    link: "text-teal-ink",
    dict: "border border-line bg-surface text-navy",
    dictMuted: "text-muted",
  },
  grow: {
    section: "bg-surface",
    carousel: "light",
    eyebrow: "",
    title: "text-navy",
    accent: "text-teal-ink",
    body: "",
    row: "border-line bg-offwhite",
    rowMuted: "text-charcoal",
    link: "text-teal-ink",
    dict: "border border-line bg-offwhite text-navy",
    dictMuted: "text-muted",
  },
};

/** "I build it." with the verb in the chapter's accent colour. */
function Title({ text, accent }: { text: string; accent: string }) {
  const [i, verb, ...rest] = text.split(" ");
  return (
    <>
      {i} <span className={accent}>{verb}</span> {rest.join(" ")}
    </>
  );
}

function DictionaryCard({ word, phonetic, definition, className, muted }: { word: string; phonetic: string; definition: string; className: string; muted: string }) {
  return (
    <figure className={`lift press w-full max-w-sm -rotate-2 rounded-xl p-6 hover:rotate-0 sm:p-7 ${className}`}>
      <p className="font-display text-3xl font-bold sm:text-4xl">{word}</p>
      <p className={`mt-1 text-[0.95rem] ${muted}`}>
        {phonetic} <em className="not-italic">· v.</em>
      </p>
      <p className="mt-4 text-lg">— {definition}</p>
    </figure>
  );
}

function ServiceRow({ s, t }: { s: Service; t: (typeof tones)[ChapterId] }) {
  return (
    <article className={`rounded-xl border p-5 sm:p-6 ${t.row}`}>
      <p className={`text-[0.95rem] ${t.rowMuted}`}>&ldquo;{s.pain}&rdquo;</p>
      <div className="mt-3 flex items-start gap-3">
        <ServiceIcon slug={s.slug} className={`mt-0.5 h-7 w-7 shrink-0 ${t.accent}`} />
        <h3 className="font-display text-xl font-bold">{s.fix}</h3>
      </div>
      <ul className="mt-3 space-y-1 text-[0.95rem]">
        {s.includes.slice(0, 3).map((x) => (
          <li key={x} className="flex gap-2">
            <span aria-hidden="true" className={t.accent}>
              /
            </span>
            {x}
          </li>
        ))}
      </ul>
      <div className={`mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[0.95rem] ${t.rowMuted}`}>
        <T>{s.timeline}</T>
        <T className="font-semibold">{s.priceFrom}</T>
      </div>
      <div className="mt-3 flex flex-wrap gap-x-5">
        <Link href={`/services/${s.slug}`} transitionTypes={["nav-forward"]} className={`group/link press inline-flex min-h-11 items-center gap-1 font-semibold underline-offset-4 hover:underline ${t.link}`}>
          Learn more
          <span aria-hidden="true" className="inline-block transition-transform duration-200 ease-[var(--ease-spring)] group-hover/link:translate-x-1">
            →
          </span>
        </Link>
        <Link href={s.proof.href} transitionTypes={["nav-forward"]} className={`press inline-flex min-h-11 items-center font-semibold underline-offset-4 hover:underline ${t.link}`} data-track="case_study">
          {s.proof.label}
        </Link>
      </div>
    </article>
  );
}

export default function Chapters() {
  return (
    <div id="work">
      {chapters.map((c, n) => {
        const t = tones[c.id];
        const rows = c.services.map((slug) => services.find((s) => s.slug === slug)!);
        const work = c.work.map((slug) => caseStudies.find((p) => p.slug === slug)).filter((p) => p && !p.placeholder);
        return (
          <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className={`scroll-mt-16 ${t.section}`}>
            <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
              <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-14">
                <div>
                  <Reveal>
                    <p className={`eyebrow mb-3 ${t.eyebrow}`}>
                      0{n + 1} — {c.label}
                    </p>
                    <h2 id={`${c.id}-title`} className={`font-display text-[2.75rem] leading-[1.02] font-bold tracking-tight sm:text-6xl lg:text-7xl ${t.title}`}>
                      <Title text={c.title} accent={t.mark ?? t.accent} />
                    </h2>
                  </Reveal>
                  <div className={`mt-8 grid gap-4 ${rows.length > 1 ? "md:grid-cols-2" : ""}`}>
                    {rows.map((s, i) => (
                      <Reveal key={s.slug} delay={i * 0.06}>
                        <ServiceRow s={s} t={t} />
                      </Reveal>
                    ))}
                  </div>
                </div>
                <Reveal delay={0.1} className="flex lg:justify-end lg:pt-10">
                  <DictionaryCard word={c.word} phonetic={c.phonetic} definition={c.definition} className={t.dict} muted={t.dictMuted} />
                </Reveal>
              </div>

              {c.id === "fix" && (
                <Reveal className="mt-10">
                  <div className="flex flex-col gap-2 rounded-xl border-2 border-teal bg-surface p-6 sm:flex-row sm:items-center sm:gap-6 sm:p-8">
                    <p className="font-display text-6xl leading-none font-bold text-navy tabular-nums">
                      24<span className="text-teal">h</span>
                    </p>
                    <p className="font-display text-xl font-semibold text-navy sm:text-2xl">I reply within {responseTime}.</p>
                  </div>
                </Reveal>
              )}

              {work.length > 0 && (
                <div className="mt-12">
                  <h3 className={`eyebrow mb-4 ${t.eyebrow}`}>Proof · {c.label}</h3>
                  <Carousel label={`${c.label} case studies`} tone={t.carousel}>
                    {work.map((p) => (
                      <WorkCard key={p!.slug} p={p!} />
                    ))}
                  </Carousel>
                </div>
              )}

              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                <WhatsAppButton label="Ask me on WhatsApp" navy={c.id === "market"} />
                <Link
                  href="/#packages"
                  className={`press inline-flex min-h-11 items-center justify-center font-semibold underline-offset-4 hover:underline sm:justify-start sm:px-3 ${t.link}`}
                >
                  or see the packages
                </Link>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
