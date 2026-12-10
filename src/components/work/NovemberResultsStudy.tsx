import Link from "next/link";
import { ph } from "@/lib/placeholder";
import Slides from "./Slides";
import { T } from "../ui";

const h2 = "font-display text-2xl font-bold text-navy sm:text-3xl";

const numbers = [
  { value: "1,267,986", label: "total views (impressions)" },
  { value: "727,234", label: "Meta accounts reached" },
  { value: "1.74×", label: "average views per account" },
];

const slides = [
  { src: "/images/november-2026/cover.webp", alt: "November results: 1.27M views in one month. 1,267,986 impressions across 727,234 Meta accounts." },
  { src: "/images/november-2026/numbers.webp", alt: "November in three numbers: 1,267,986 total views, 727,234 Meta accounts reached, 1.74 average times each account saw it." },
  { src: "/images/november-2026/december.webp", alt: "November was the warm-up. The holidays bring more attention than any other month. In December, we push harder." },
];

export default function NovemberResultsStudy() {
  return (
    <>
      <p className="eyebrow mb-3">Monthly results · Meta · November 2026</p>
      <h1 className="font-display text-4xl font-bold tracking-tight text-navy sm:text-5xl">1.27 million views in one month</h1>
      <p className="mt-5 text-lg">
        In November 2026, the work I ran on Meta was shown <strong className="text-navy">1,267,986 times</strong> to{" "}
        <strong className="text-navy">727,234 accounts</strong>. Both totals come straight from Meta.
      </p>

      <section className="mt-14">
        <h2 className={h2}>November, in three numbers</h2>
        <dl className="mt-6 grid gap-3 sm:grid-cols-3">
          {numbers.map((m) => (
            <div key={m.label} className="flex flex-col rounded-xl border border-line bg-surface p-5">
              <dt className="text-[0.95rem] text-charcoal">{m.label}</dt>
              <dd className="order-first font-display text-4xl font-bold tabular-nums text-navy">{m.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-[0.95rem]">
          <strong className="text-navy">Reach</strong> counts the accounts that saw the work at least once.{" "}
          <strong className="text-navy">Impressions</strong> count every time it was shown. Divide one by the other and each account
          saw it about 1.74 times: often enough to be remembered, not so often that people tune it out.
        </p>
        <T as="p" className="mt-4">{ph("November 2026: which accounts or campaigns these totals cover")}</T>
      </section>

      <section className="mt-14">
        <h2 className={h2}>What comes next</h2>
        <p className="mt-4">
          November was the warm-up. The holidays bring more attention than any other month, so December is when we push harder.
          For what reach turns into once people start messaging, see{" "}
          <Link href="/work/africa-client-campaign" transitionTypes={["nav-forward"]} className="font-semibold text-teal-ink underline underline-offset-4">
            821 conversations for $66.31
          </Link>
          , or the earlier{" "}
          <Link href="/work/reach-milestone" transitionTypes={["nav-forward"]} className="font-semibold text-teal-ink underline underline-offset-4">
            192,377-people milestone
          </Link>
          .
        </p>
      </section>

      <section className="mt-14">
        <h2 className={h2}>The results post</h2>
        <p className="mt-3">The carousel I published. Tap a slide to zoom.</p>
        <div className="mt-6">
          <Slides slides={slides} />
        </div>
      </section>
    </>
  );
}
