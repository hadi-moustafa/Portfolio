import { processSteps } from "@/lib/content";
import Reveal from "./Reveal";
import { Section, SectionHeading } from "./ui";

export default function Process() {
  return (
    <Section id="process">
      <Reveal>
        <SectionHeading id="process" eyebrow="How it works" title="From a free call to a working system" />
      </Reveal>
      <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((s, i) => (
          <li key={s.title}>
            <Reveal delay={i * 0.07} className="h-full">
              <div className="h-full rounded-xl border border-line bg-surface p-6">
                <span className="flex items-center gap-3" aria-hidden="true">
                  <span className="font-display text-4xl font-bold text-teal">0{i + 1}</span>
                  {i < processSteps.length - 1 && <span className="hidden h-0.5 flex-1 rounded bg-teal/30 lg:block" />}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold text-navy">{s.title}</h3>
                <p className="mt-2 text-[0.95rem]">{s.body}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
