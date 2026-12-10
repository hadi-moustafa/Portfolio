import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { aboutFacts, contact, education, instagramPosts, timeline } from "@/lib/content";
import { real, SHOW_PLACEHOLDERS } from "@/lib/placeholder";
import CtaBox from "@/components/CtaBox";
import Carousel from "@/components/Carousel";
import Currently from "@/components/Currently";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import { Ph, T, textLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Hadi Moustafa",
  description:
    "Who's behind se.hadi: Hadi Moustafa, software engineer and digital marketer in Lebanon. What I'm working on now, my background, timeline and résumé.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
};

const h2 = "font-display text-2xl font-bold text-navy sm:text-3xl";

export default function AboutPage() {
  const facts = real(aboutFacts, (f) => f);
  return (
    <PageShell wide crumbs={[{ name: "About", path: "/about" }]}>
      <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-center md:gap-14">
        <Reveal>
          <Image
            src="/images/hadi-headshot.webp"
            alt="Hadi Moustafa, software engineer and digital marketer, in a dark suit and glasses"
            width={800}
            height={1000}
            sizes="(min-width: 768px) 400px, 100vw"
            preload
            className="w-full max-w-[300px] -rotate-1 rounded-xl border border-line md:max-w-[400px]"
          />
        </Reveal>
        <Reveal delay={0.06}>
          <p className="eyebrow mb-3">About</p>
          <h1 className="font-display text-[2.6rem] leading-[1.05] font-bold tracking-tight text-navy sm:text-6xl">
            Hi, I&apos;m Hadi<span className="slash text-teal">/</span>
          </h1>
          <div className="mt-6 space-y-4 text-[1.05rem] leading-relaxed">
            <p>
              I&apos;m a software engineer and digital marketer in Lebanon. One person builds your system, keeps it running
              and helps the right customers find it, with no account managers and no handoffs. My latest project replaced a
              local ISP&apos;s Excel sheets and paper with a{" "}
              <Link href="/work/isp-net" transitionTypes={["nav-forward"]} className="font-semibold text-teal-ink underline underline-offset-4">
                billing and collections platform
              </Link>
              .
            </p>
            <p>
              <Link href="/work/isp-net" transitionTypes={["nav-forward"]} className="font-semibold text-teal-ink underline underline-offset-4">
                I build systems that handle money correctly
              </Link>
              : concurrency-tested, audit-logged, no double charges.
            </p>
          </div>
        </Reveal>
      </div>

      <Currently className="mt-16" />

      {(facts.length > 0 || SHOW_PLACEHOLDERS) && (
        <section aria-labelledby="facts-title" className="mt-16">
          <h2 id="facts-title" className={h2}>
            A few things about me
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {facts.map((f, i) => (
              <li key={i}>
                <Reveal delay={i * 0.05} className="h-full">
                  <div className="flex h-full gap-3 rounded-xl border border-line bg-surface p-5">
                    <span aria-hidden="true" className="font-display text-xl font-bold text-teal-ink">
                      /
                    </span>
                    <T as="p">{f}</T>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="path-title" className="mt-16">
        <h2 id="path-title" className={h2}>
          The path so far
        </h2>
        <ol className="mt-6 grid gap-5 border-l-2 border-line pl-6 sm:grid-cols-2 sm:border-l-0 sm:pl-0">
          {timeline.map((t) => (
            <li key={t.role} className="relative sm:border-l-2 sm:border-line sm:pl-5">
              <span className="absolute top-1.5 -left-[31px] h-2.5 w-2.5 rounded-full bg-teal sm:-left-[6px]" />
              <div className="text-xs font-semibold tracking-wide text-teal-ink">{t.date}</div>
              <div className="font-display font-semibold text-navy">{t.role}</div>
              <div className="text-sm text-charcoal">{t.org}</div>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-[0.95rem]">{education}</p>
        <div className="mt-3 flex flex-wrap gap-x-6">
          <a href="/resume.pdf" className={textLink} data-track="resume">
            Download résumé (PDF)
          </a>
          <a href={contact.linkedin} className={textLink}>
            LinkedIn ↗
          </a>
          <Link href="/engineering" transitionTypes={["nav-forward"]} className={textLink}>
            Engineering notes →
          </Link>
        </div>
      </section>

      {(instagramPosts.length > 0 || SHOW_PLACEHOLDERS) && (
        <section aria-labelledby="ig-title" className="mt-16">
          <h2 id="ig-title" className={h2}>
            Lately on Instagram
          </h2>
          <p className="mt-2">
            <a href={contact.instagram} className="font-semibold text-teal-ink underline underline-offset-4">
              {contact.instagramHandle}
            </a>
          </p>
          <div className="mt-6">
            {instagramPosts.length > 0 ? (
              <Carousel label="Latest Instagram posts">
                {instagramPosts.map((post) => (
                  <li key={post.src}>
                    <a href={post.href} className="press lift block overflow-hidden rounded-xl border border-line bg-surface">
                      <Image src={post.src} alt={post.alt} width={post.w} height={post.h} sizes="(min-width: 640px) 320px, 78vw" className="aspect-[4/5] w-full object-cover" />
                    </a>
                  </li>
                ))}
              </Carousel>
            ) : (
              <Ph block>latest Instagram posts (export images to public/images/instagram/, list them in instagramPosts)</Ph>
            )}
          </div>
        </section>
      )}

      <div className="max-w-3xl">
        <CtaBox title="Want to work together?" />
      </div>
    </PageShell>
  );
}
