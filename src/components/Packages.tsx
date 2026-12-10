import { ownership, packages, paymentTerms } from "@/lib/content";
import Reveal from "./Reveal";
import { Section, SectionHeading, WhatsAppButton } from "./ui";

/** Bundles across the four chapters. The middle one is highlighted. */
export default function Packages() {
  return (
    <Section id="packages">
      <Reveal>
        <SectionHeading
          id="packages"
          eyebrow="Packages"
          title="Or pick a package"
          intro="Several services together, for one price. Ad budgets are paid to Meta or TikTok directly, on top."
        />
      </Reveal>
      <div className="mt-10 grid gap-5 md:grid-cols-3 md:items-stretch">
        {packages.map((p, i) => {
          const hot = i === 1;
          return (
            <Reveal key={p.name} delay={i * 0.06} className="h-full">
              <article
                className={`flex h-full flex-col rounded-xl border p-6 sm:p-7 ${
                  hot ? "on-dark border-navy bg-navy text-offwhite" : "border-line bg-surface"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className={`font-display text-xl font-bold ${hot ? "text-offwhite" : "text-navy"}`}>{p.name}</h3>
                  {hot && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-teal px-2.5 py-1 font-display text-xs font-semibold text-navy">
                      <span className="h-1.5 w-1.5 rounded-full bg-navy" />
                      MY PICK
                    </span>
                  )}
                </div>
                <p className={`mt-2 font-display text-4xl font-bold tabular-nums ${hot ? "text-offwhite" : "text-navy"}`}>{p.price}</p>
                <p className={`mt-2 text-[0.95rem] ${hot ? "text-offwhite/85" : ""}`}>{p.summary}</p>
                <ul className={`mt-5 space-y-2 border-t pt-5 text-[0.95rem] ${hot ? "border-offwhite/15" : "border-line"}`}>
                  {p.includes.map((x) => (
                    <li key={x} className="flex gap-2">
                      <span aria-hidden="true" className={hot ? "text-teal" : "text-teal-ink"}>
                        /
                      </span>
                      {x}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-7">
                  <WhatsAppButton className="w-full" label={i === packages.length - 1 ? "Ask for a quote" : `Start with ${p.name}`} />
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
      <p className="mt-8 text-[0.95rem]">
        {paymentTerms} <strong className="text-navy">{ownership}</strong>
      </p>
    </Section>
  );
}
