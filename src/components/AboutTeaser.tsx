import Image from "next/image";
import Link from "next/link";
import Currently from "./Currently";
import Reveal from "./Reveal";
import { Section, SectionHeading, textLink } from "./ui";

/** Short "who's behind this" on the home page; the full story lives on /about. */
export default function AboutTeaser() {
  return (
    <Section id="about">
      <div className="grid items-center gap-8 md:grid-cols-[auto_1fr] md:gap-12">
        <Reveal>
          <Link href="/about" transitionTypes={["nav-forward"]} className="press lift block w-40 sm:w-52" aria-label="About Hadi">
            <Image
              src="/images/hadi-headshot.webp"
              alt="Hadi Moustafa, software engineer and digital marketer, in a dark suit and glasses"
              width={800}
              height={1000}
              sizes="(min-width: 640px) 208px, 160px"
              className="w-full -rotate-2 rounded-xl border border-line"
            />
          </Link>
        </Reveal>
        <Reveal delay={0.06}>
          <SectionHeading id="about" eyebrow="About" title="One person, start to finish" />
          <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed">
            I&apos;m Hadi, a software engineer and digital marketer in Lebanon. One person builds your system, keeps it
            running and helps the right customers find it, with no account managers and no handoffs.
          </p>
          <Link href="/about" transitionTypes={["nav-forward"]} className={`${textLink} mt-2`}>
            More about me
            <span aria-hidden="true" className="inline-block transition-transform duration-200 ease-[var(--ease-spring)] group-hover/link:translate-x-1">
              →
            </span>
          </Link>
        </Reveal>
      </div>
      <Currently className="mt-10" />
    </Section>
  );
}
