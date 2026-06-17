import Link from "next/link";

const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME ?? "Mergelog";

export const metadata = { title: `Privacy — ${APP_NAME}` };

export default function PrivacyPage() {
  return (
    <main className="legal">
      <h1>Privacy Policy</h1>
      <p>
        <strong>{APP_NAME}</strong> is an early-access product operated by
        Variety. This is a placeholder privacy notice for the waitlist period.
      </p>
      <h3>What we collect</h3>
      <p>
        If you join the waitlist, we store the email address you provide, your
        optional answer about which changelog tool you use today, and basic
        acquisition attribution (which link or campaign brought you here). We
        use privacy-friendly, cookieless analytics (Vercel Analytics) to count
        visits — no cross-site tracking.
      </p>
      <h3>How we use it</h3>
      <p>
        Only to email you when early access opens and to understand which
        channels reach the right people. We do not sell or share your data.
      </p>
      <h3>Removal</h3>
      <p>
        Reply to any email from us, or write to{" "}
        <a href="mailto:hello@usevariety.com">hello@usevariety.com</a>, and
        we&apos;ll delete your details.
      </p>
      <p>
        <Link href="/">← Back</Link>
      </p>
    </main>
  );
}
