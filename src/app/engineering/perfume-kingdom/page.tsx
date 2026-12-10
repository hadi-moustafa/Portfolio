import type { Metadata } from "next";
import Link from "next/link";
import { engineeringProjects } from "@/lib/content";
import { absoluteUrl, SITE_URL } from "@/lib/site";
import CtaBox from "@/components/CtaBox";
import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import { textLink } from "@/components/ui";

const p = engineeringProjects.find((e) => e.slug === "perfume-kingdom")!;
const h2 = "font-display text-2xl font-bold text-navy sm:text-3xl";
const title = "Perfume Kingdom: building the part nobody sees first";

export const metadata: Metadata = {
  title: "Perfume Kingdom engineering notes",
  description: p.metaDescription,
  alternates: { canonical: "/engineering/perfume-kingdom" },
  openGraph: { title, description: p.metaDescription, url: "/engineering/perfume-kingdom", type: "article" },
};

const Bullets = ({ items }: { items: React.ReactNode[] }) => (
  <ul className="mt-4 space-y-3">
    {items.map((x, i) => (
      <li key={i} className="flex gap-3">
        <span aria-hidden="true" className="font-display font-bold text-teal-ink">
          /
        </span>
        <span>{x}</span>
      </li>
    ))}
  </ul>
);

const Code = ({ children }: { children: string }) => (
  <code className="rounded bg-navy/[0.06] px-1.5 py-0.5 text-[0.92em] text-navy">{children}</code>
);

const stack = [
  { k: "App", v: "Next.js 16 (App Router, Cache Components) in a pnpm + Turborepo monorepo" },
  { k: "Logic", v: "packages/core: pure, unit-tested business rules" },
  { k: "Data", v: "Postgres 18 + Drizzle ORM, row-level security on every tenant table" },
  { k: "Hosting", v: "DigitalOcean droplet running Coolify, Cloudflare in front" },
  { k: "Money", v: "Integer USD cents everywhere; LBP is display-only. No floats near prices." },
  { k: "Decisions", v: "110+ written down before code; 16 ADRs for the lasting ones" },
];

/** Bugs worth writing down: what happened, the fix, and what it taught. */
const bugs: { title: string; what: React.ReactNode; fix: React.ReactNode; lesson: string }[] = [
  {
    title: "Deploys rolled back while the app worked fine",
    what: (
      <>
        Coolify&apos;s health check said “connection refused” and rolled back every deploy. It runs <Code>wget http://localhost:3000</Code>{" "}
        inside the container, and on Alpine <Code>localhost</Code> resolves to IPv6 <Code>::1</Code> first, while Next.js was bound to IPv4
        only.
      </>
    ),
    fix: (
      <>
        Bind dual-stack (<Code>HOSTNAME=::</Code>), and make CI run the same wget-to-localhost check inside the built image, so this
        class of bug fails the PR instead of the deploy.
      </>
    ),
    lesson: "Reproduce the platform's exact check in CI, not a friendlier version of it.",
  },
  {
    title: "Couldn't SSH into my own server from home",
    what: (
      <>
        Some Lebanese networks block outgoing port 22. I added port 2222, but Ubuntu 24.04 starts SSH through a systemd socket that, with
        custom ports, only listened on IPv6.
      </>
    ),
    fix: (
      <>
        Switched to the classic <Code>ssh.service</Code> and fixed <Code>/run/sshd</Code> disappearing on reboot with a tmpfiles rule,
        all from the provider&apos;s recovery console so a mistake couldn&apos;t lock me out.
      </>
    ),
    lesson: "Change remote access from a door you can't lock yourself out of.",
  },
  {
    title: "The local database failed at random on first run",
    what: (
      <>
        Postgres&apos;s first-run init starts a <em>temporary</em> server on the Unix socket only. The socket-based health check passed
        against that temporary server, which then shut down: <Code>ECONNRESET</Code>.
      </>
    ),
    fix: (
      <>
        Health check over TCP (127.0.0.1) and <Code>docker compose up --wait</Code>.
      </>
    ),
    lesson: "“Healthy” has to mean the server I will actually talk to is ready.",
  },
  {
    title: "“Migration failed: Failed query: select pg_advisory_lock(…)”",
    what: (
      <>
        The first staging deploy with a database rolled back with only that line. Drizzle wraps driver errors and the real reason lives in{" "}
        <Code>error.cause</Code>, but my own log redaction printed only the first line of the wrapper.
      </>
    ),
    fix: (
      <>
        Print the first line of the cause (<Code>password authentication failed…</Code>, <Code>ENOTFOUND…</Code>), and a CI test that a
        broken database URL produces the real reason. The root cause was a placeholder host left in the connection URLs.
      </>
    ),
    lesson: "Redaction shouldn't remove the one line you need at 2 am.",
  },
  {
    title: "Production health check green, homepage 404",
    what: (
      <>
        The same code worked on staging, so I suspected data. Checking from outside showed the 404 came from the app&apos;s host lookup:
        the shop didn&apos;t exist, because the seed had run with the wrong database variable and exited with an easy-to-miss error.
      </>
    ),
    fix: <>Re-ran the idempotent seed and the site came up immediately, no redeploy. Every runbook step now ends with a ✅ line to look for.</>,
    lesson: "Check the public result from outside after each step instead of trusting “it worked”.",
  },
  {
    title: "A brand colour that was 0.16 short",
    what: (
      <>
        Lighthouse accessibility was 95, not 100: the gold accent on cream was 4.34:1, and WCAG AA needs 4.5:1 for small text.
      </>
    ),
    fix: (
      <>
        Fixed the token, not the page (<Code>#8f6229</Code>, 4.98:1), plus a unit test that checks every text/background pair in light and
        dark, confirmed to fail on the old colour.
      </>
    ),
    lesson: "Fix design problems at the token so the whole site inherits the fix.",
  },
];

export default function PerfumeKingdomEngineeringPage() {
  return (
    <PageShell
      wide
      crumbs={[
        { name: "Engineering notes", path: "/engineering" },
        { name: "Perfume Kingdom", path: "/engineering/perfume-kingdom" },
      ]}
    >
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: title,
          description: p.metaDescription,
          url: absoluteUrl("/engineering/perfume-kingdom"),
          author: { "@id": `${SITE_URL}/#person` },
          about: { "@type": "SoftwareApplication", name: "Perfume Kingdom", url: "https://perfumekingdom.store", applicationCategory: "BusinessApplication" },
          inLanguage: "en",
        }}
      />
      <div className="max-w-3xl">
        <p className="eyebrow mb-3">My own product · Multi-tenant SaaS · Phase 1</p>
        <h1 className="font-display text-4xl font-bold tracking-tight text-navy sm:text-5xl">{title}</h1>
        <p className="mt-5 text-lg">
          Perfume Kingdom is a multi-tenant platform for perfume shops in Lebanon: a storefront, a shop admin and a platform console, with
          a Refill Studio where customers build a perfume from oils, bottle size and strength. Phase 1 was the foundation: isolation,
          auth, deploys, backups and two live environments. These are the notes, including the parts that went wrong.
        </p>
        <div className="mt-4 flex flex-wrap gap-x-6">
          <a href="https://perfumekingdom.store" className={textLink}>
            perfumekingdom.store&nbsp;↗
          </a>
          <Link href="/work/perfume-kingdom" transitionTypes={["nav-back"]} className={textLink}>
            The plain-language version&nbsp;→
          </Link>
        </div>
      </div>

      <dl className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {stack.map((s) => (
          <div key={s.k} className="rounded-xl border border-line bg-surface p-5">
            <dt className="eyebrow">{s.k}</dt>
            <dd className="mt-2">{s.v}</dd>
          </div>
        ))}
      </dl>

      <div className="max-w-3xl">
        <section className="mt-14">
          <h2 className={h2}>Shops that can&apos;t see each other&apos;s data</h2>
          <p className="mt-4">
            The goal: a bug in a query must never show one shop&apos;s data to another. Isolation is enforced by the database, and it fails
            closed.
          </p>
          <Bullets
            items={[
              <>Every tenant table has <Code>shop_id</Code> and Postgres row-level security, enabled and <em>forced</em>, so even the table owner is bound.</>,
              <>Separate least-privilege roles: migrator, app (no RLS bypass), auth, platform (audit-logged), read-only, an emergency role with no login until needed, and a backup role.</>,
              <><Code>withShop(db, shopId, fn)</Code> sets the shop transaction-locally, so a pooled connection can&apos;t carry a shop into the next request. Forgetting it returns <em>no rows</em>, never someone else&apos;s.</>,
              <>Composite tenant keys, so a foreign key can&apos;t point at another shop&apos;s row.</>,
              <>A CI meta-test inspects the live schema: any table without forced RLS and a policy fails the build. Isolation tests have shop A try to read and write shop B&apos;s data and get nothing.</>,
            ]}
          />
          <h3 className="mt-8 font-display text-xl font-semibold text-navy">The chicken-and-egg: which shop is this request for?</h3>
          <p className="mt-3">
            A request arrives with a host name, and the shop has to be found before any shop is set, but RLS hides everything until one is.
            A <Code>SECURITY DEFINER</Code> lookup function doesn&apos;t help: its owner is bound by forced RLS too. The fix was a narrow
            policy on <Code>shop_domains</Code> that lets the app read only the row matching a transaction-local lookup host, explicitly
            allowlisted in the RLS audit. Only the <Code>Host</Code> header counts, and unknown or suspended shops get a real 404, with no
            fallback shop.
          </p>
        </section>

        <section className="mt-14">
          <h2 className={h2}>Login and 2FA</h2>
          <Bullets
            items={[
              <>One auth instance per surface (shop admin, platform console), each with its own cookie; a session only works where it was created.</>,
              <>TOTP 2FA required for owners. Turning it on ends other sessions, and a database trigger stops a verified secret from being replaced.</>,
              <>Access is re-read on every request, so removing someone takes effect immediately. Wrong password, unknown email and no access all get the same answer.</>,
              <>Rate limits in Postgres, keyed by HMAC per IPv4 address or IPv6 /64, checked IP-first so a blocked IP can&apos;t burn an account&apos;s budget.</>,
              <>Password-reset tokens: 256 random bits, stored hashed, single use, 30 minutes, carried in the URL <em>fragment</em> so they never reach a server log, and not consumed by opening the link, so email scanners can&apos;t break it.</>,
              <>No owner sign-up page: the platform owner is created by a CLI command that prints a one-time link.</>,
            ]}
          />
        </section>

        <section className="mt-14">
          <h2 className={h2}>Backups I&apos;ve actually restored</h2>
          <Bullets
            items={[
              <>Nightly <Code>pg_dump</Code>, encrypted with <Code>age</Code> using only a public key, streamed to Cloudflare R2. The server can encrypt but never decrypt.</>,
              <>The backup container turns unhealthy if no backup has succeeded in 26 hours. 30-day retention; the storage token is scoped to one bucket and the server&apos;s IP.</>,
              <>Every PR runs a full backup and restore in CI against real Postgres, checks the file is encrypted, restores into a fresh database and compares every table&apos;s row count.</>,
              <>Restore drills on my laptop for both staging and production: 42 tables each, the right shops, no demo data in production.</>,
            ]}
          />
        </section>

        <section className="mt-14">
          <h2 className={h2}>Why ufw wasn&apos;t enough</h2>
          <p className="mt-4">
            Rate limits trust Cloudflare&apos;s <Code>cf-connecting-ip</Code> header, so anyone reaching the server directly could forge it.
            Docker publishes ports by writing iptables rules that bypass ufw, so the firewall lives at the cloud provider instead: HTTPS only
            from Cloudflare&apos;s IP ranges, no port 80. Verified from outside: every port on the raw IP times out, and the sites still work
            through Cloudflare.
          </p>
        </section>

        <section className="mt-14">
          <h2 className={h2}>Going live without a broken minute</h2>
          <p className="mt-4">
            The app shows a holding page until it has a database URL, and an unknown host returns 404 by design. So the production cut-over
            ran in two rounds: deploy with only the migrator URL so migrations run behind the holding page, seed the flagship shop, then add
            the app and auth URLs. The homepage went from holding page to the shop&apos;s own “Coming soon” with no error window. Production
            has fresh secrets (nothing reused from staging) and manual deploys; containers run migrations under an advisory lock and exit
            if they fail, so the previous version keeps serving.
          </p>
        </section>
      </div>

      <section className="mt-14">
        <h2 className={h2}>Bugs that taught me something</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {bugs.map((b, i) => (
            <Reveal key={b.title} delay={(i % 2) * 0.06} className="h-full">
              <article className="flex h-full flex-col rounded-xl border border-line bg-surface p-6">
                <h3 className="font-display text-lg font-semibold text-navy">{b.title}</h3>
                <p className="mt-3 text-[0.95rem]">{b.what}</p>
                <p className="mt-3 text-[0.95rem]">
                  <strong className="text-navy">Fix: </strong>
                  {b.fix}
                </p>
                <p className="mt-auto border-t border-line pt-3 font-display text-[0.95rem] font-semibold text-teal-ink">{b.lesson}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="max-w-3xl">
        <section className="mt-14">
          <h2 className={h2}>When the safety nets caught me</h2>
          <h3 className="mt-6 font-display text-xl font-semibold text-navy">The secret scanner flagged a real token in a test</h3>
          <p className="mt-3">
            gitleaks failed a PR on a password-reset token I&apos;d copied into a test fixture from a local run. It was expired and already
            used, so harmless, but real. Instead of allowlisting it, I rewrote the unmerged branch and replaced fixtures with strings that
            are obviously fake but token-shaped. Don&apos;t silence the scanner; make test data impossible to mistake for secrets.
          </p>
          <h3 className="mt-6 font-display text-xl font-semibold text-navy">A private key ended up in an AI chat</h3>
          <p className="mt-3">
            While setting up backup encryption, my editor sent its current selection along with a message, and it contained the backup
            private key. I caught it immediately, generated a new key pair, stored the private key offline and marked the old public key
            “never use”. No backup had used it yet. Now secrets are generated and read only in my own terminal; the assistant only ever sees
            public keys.
          </p>
        </section>

        <section className="mt-14">
          <h2 className={h2}>Phase 1 in numbers</h2>
          <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { v: "19", l: "pull requests" },
              { v: "16", l: "architecture decision records" },
              { v: "2", l: "live environments, separate secrets" },
              { v: "99", l: "Lighthouse mobile performance" },
            ].map((m) => (
              <div key={m.l} className="flex flex-col rounded-xl border border-line bg-surface p-4">
                <dt className="text-sm text-charcoal">{m.l}</dt>
                <dd className="order-first font-display text-3xl font-bold tabular-nums text-navy">{m.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4">
            CI on every PR: format, lint, typecheck, unit and integration tests on real Postgres, Docker build and smoke test, full backup and
            restore, and secret scanning. Lighthouse against the live sites: performance 99 on <Code>/</Code>, 92 on <Code>/ar</Code>, best
            practices and SEO 100.
          </p>
        </section>

        <section className="mt-14">
          <h2 className={h2}>Next: the storefront</h2>
          <p className="mt-4">
            Phase 2 builds what customers will use (catalogue, product pages, themes) on top of this foundation, starting with a clickable
            mockup tested on a phone in English and Arabic, light and dark. Then the Refill Studio pricing in <Code>packages/core</Code>,
            orders and payments.
          </p>
        </section>

        <CtaBox title="Need a system that has to be right about money and data?" />
      </div>
    </PageShell>
  );
}
