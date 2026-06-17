import Link from "next/link";

const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME ?? "Mergelog";

export const metadata = { title: `Terms — ${APP_NAME}` };

export default function TermsPage() {
  return (
    <main className="legal">
      <h1>Terms of Service</h1>
      <p>
        <strong>{APP_NAME}</strong> is an early-access product operated by
        Variety. This page is a placeholder during the early-access waitlist
        period and will be replaced with full terms before any paid service is
        offered.
      </p>
      <p>
        By joining the waitlist you agree that we may email you about early
        access to {APP_NAME}. We will not sell or share your email address. You
        can ask us to remove your details at any time by replying to any email
        we send.
      </p>
      <p>
        No paid service is being sold yet. Nothing on this page is an offer to
        sell or a binding commitment to deliver any specific feature.
      </p>
      <p>
        Questions? Email{" "}
        <a href="mailto:hello@usevariety.com">hello@usevariety.com</a>.
      </p>
      <p>
        <Link href="/">← Back</Link>
      </p>
    </main>
  );
}
