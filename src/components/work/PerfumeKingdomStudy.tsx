import Link from "next/link";
import { textLink } from "../ui";

const h2 = "font-display text-2xl font-bold text-navy sm:text-3xl";

const foundation = [
  "Each shop's data is completely separate. One shop can never see another shop's products, orders or customers.",
  "Shop owners log in with two-step verification.",
  "Every night the data is backed up, encrypted, to a separate location, and I've tested restoring it. A backup you've never restored isn't really a backup.",
  "The site is fast on a phone, readable in light and dark mode, and works right-to-left for Arabic.",
  "It's live at perfumekingdom.store, showing a “Coming soon” page for now.",
];

const next = [
  { title: "Storefront", body: "Home page, product listings, product pages, deals and the cart. Starting with a clickable mockup, tested on a phone in English and Arabic, light and dark, before building the real pages." },
  { title: "Refill Studio", body: "Customers make their own perfume: a scent, a bottle size and a strength, with the price shown right away." },
  { title: "Checkout & payments", body: "Orders and payments, built on the money rules decided up front." },
  { title: "Shop-owner tools", body: "Everything an owner needs to run their store day to day." },
];

export default function PerfumeKingdomStudy() {
  return (
    <>
      <p className="eyebrow mb-3">My own product · In progress · Lebanon</p>
      <h1 className="font-display text-4xl font-bold tracking-tight text-navy sm:text-5xl">Perfume Kingdom</h1>
      <p className="mt-5 text-xl">
        An online platform for perfume shops in Lebanon. Any perfume shop can have its own online store, in English and Arabic, that
        works well on a phone.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 font-display text-sm font-semibold text-navy">
          <span className="h-2 w-2 rounded-full bg-coral animate-[pulse-dot_2s_infinite]" aria-hidden="true" />
          In progress: foundation done, storefront next
        </span>
        <a href="https://perfumekingdom.store" className={textLink}>
          perfumekingdom.store&nbsp;↗
        </a>
      </div>

      <section className="mt-14">
        <h2 className={h2}>The idea</h2>
        <p className="mt-4">
          Customers will also get a <strong className="text-navy">Refill Studio</strong>, where they make their own perfume by choosing a
          scent, a bottle size and a strength, and see the price right away.
        </p>
        <figure className="mt-6 max-w-md -rotate-1 rounded-xl border border-line bg-surface p-6">
          <p className="font-display text-3xl font-bold text-navy">refill</p>
          <p className="text-[0.95rem] text-muted">/ˌriːˈfɪl/ · v.</p>
          <p className="mt-3 text-lg">— choosing a scent, a bottle size and a strength, and seeing the price right away.</p>
        </figure>
      </section>

      <section className="mt-14">
        <h2 className={h2}>The foundation is done</h2>
        <p className="mt-4">Before building anything customers will see, I wanted the parts nobody notices to be solid.</p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {foundation.map((x) => (
            <li key={x} className="flex gap-3 rounded-xl border border-line bg-surface p-5">
              <span aria-hidden="true" className="font-display font-bold text-teal-ink">
                ✓
              </span>
              {x}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className={h2}>Every decision written down first</h2>
        <p className="mt-4">
          Before writing any code, I listed <strong className="text-navy">more than 110 decisions</strong> and put them in writing: how
          prices are rounded, how much a discount can take off, what a customer sees when something is out of stock. Getting these right
          up front means fewer surprises later, especially anything to do with money.
        </p>
      </section>

      <section className="mt-14">
        <h2 className={h2}>What&apos;s next</h2>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2">
          {next.map((s, i) => (
            <li key={s.title} className="rounded-xl border border-line bg-surface p-5">
              <span aria-hidden="true" className="font-display text-3xl font-bold text-teal">
                0{i + 1}
              </span>
              <h3 className="mt-1 font-display text-lg font-semibold text-navy">{s.title}</h3>
              <p className="mt-1 text-[0.95rem]">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-14 rounded-xl border-2 border-teal bg-surface p-6 sm:p-8">
        <h2 className="font-display text-2xl font-bold text-navy">For developers</h2>
        <p className="mt-2">
          How the foundation was built: database-enforced isolation between shops, 2FA, encrypted backups, the firewall, and the bugs
          that taught me something.
        </p>
        <Link href="/engineering/perfume-kingdom" transitionTypes={["nav-forward"]} className={`${textLink} mt-2`}>
          Read the engineering notes&nbsp;→
        </Link>
      </section>
    </>
  );
}
