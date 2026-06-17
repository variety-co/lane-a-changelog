import Link from "next/link";
import { WaitlistForm } from "./waitlist-form";

const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME ?? "Mergelog";

export default function HomePage() {
  return (
    <>
      <header className="site">
        <div className="inner">
          <span className="brand">
            {APP_NAME}
            <span className="dot">.</span>
          </span>
          <span className="badge">by Variety · early access</span>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="hero wrap">
          <span className="eyebrow">Linear & Vercel-native</span>
          <h1>Changelogs that write the first draft themselves.</h1>
          <p className="sub">
            {APP_NAME} turns your merged PRs and shipped Linear issues into a
            clean, hosted public changelog — with email and RSS built in. You
            edit and publish; you don&apos;t start from a blank page.
          </p>
          <WaitlistForm />
        </section>

        {/* Benefits */}
        <section className="benefits wrap">
          <div className="grid3">
            <div className="benefit">
              <h3>Drafted from what you already shipped</h3>
              <p>
                Connect GitHub and Linear. Merged PRs and completed issues
                become grouped, human-readable draft entries — grouped by
                &ldquo;New / Improved / Fixed,&rdquo; not a raw commit dump.
              </p>
            </div>
            <div className="benefit">
              <h3>A hosted page your users actually see</h3>
              <p>
                Your own clean changelog page on a subdomain, plus an email
                broadcast and an RSS feed so updates reach users where they
                are — not buried in GitHub releases.
              </p>
            </div>
            <div className="benefit">
              <h3>Built for solo founders &amp; small teams</h3>
              <p>
                No seat-based pricing games, no enterprise onboarding. Flat
                price, set up in an afternoon, made for people who&apos;d
                rather be shipping than writing release notes.
              </p>
            </div>
          </div>
        </section>

        {/* Changelog mock */}
        <section className="mock wrap">
          <h2 className="section-title">What your changelog looks like</h2>
          <p className="section-sub">
            A sample page, auto-drafted from a week of merged PRs.
          </p>
          <div className="changelog">
            <div className="entry">
              <div className="meta">June 14, 2026 · v1.8.0</div>
              <span className="tag">New</span>
              <span className="tag fix">Improved</span>
              <h4>Saved filters &amp; faster project search</h4>
              <p>
                You can now pin filter sets to your sidebar, and project search
                returns results roughly 3× faster on large workspaces. Drafted
                from 4 merged PRs and 2 shipped Linear issues.
              </p>
            </div>
            <div className="entry">
              <div className="meta">June 7, 2026 · v1.7.2</div>
              <span className="tag fix">Fixed</span>
              <h4>Webhook retries no longer double-fire</h4>
              <p>
                Resolved a race where a retried webhook could process an event
                twice. Idempotency keys are now enforced end to end.
              </p>
            </div>
            <div className="entry">
              <div className="meta">May 30, 2026 · v1.7.0</div>
              <span className="tag">New</span>
              <h4>Email digest for subscribers</h4>
              <p>
                Readers can subscribe to a weekly digest of everything you
                shipped — sent automatically, no extra step from you.
              </p>
            </div>
          </div>
          <p className="mock-caption">
            Illustrative sample. {APP_NAME} is in early access — this is a
            preview of the output, not a live customer page.
          </p>
        </section>

        {/* Pricing teaser */}
        <section className="pricing wrap">
          <h2 className="section-title">Simple, flat pricing</h2>
          <p className="section-sub">
            One plan, no per-seat fees. Final price set at launch.
          </p>
          <div className="price">
            $29–49<small> / month</small>
          </div>
          <p className="section-sub" style={{ marginTop: "0.8rem" }}>
            Early-access members lock in the launch price. Join the list to help
            us land it.
          </p>
        </section>

        {/* Footer CTA */}
        <section className="cta-foot wrap">
          <h2 className="section-title">Stop writing changelogs from scratch.</h2>
          <p className="section-sub">
            Reserve early access — we&apos;ll email you when it opens.
          </p>
          <WaitlistForm />
        </section>
      </main>

      <footer className="site">
        <div className="inner">
          <span>
            {APP_NAME} — a{" "}
            <a href="https://usevariety.com" target="_blank" rel="noreferrer">
              Variety
            </a>{" "}
            product. Honest by default: no fake testimonials, no customers yet.
          </span>
          <span>
            <Link href="/terms">Terms</Link> · <Link href="/privacy">Privacy</Link>
          </span>
        </div>
      </footer>
    </>
  );
}
