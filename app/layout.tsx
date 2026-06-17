import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME ?? "Mergelog";
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://lane-a-changelog.vercel.app";

const OG_DESCRIPTION =
  "Hosted changelog auto-drafted from merged PRs and shipped Linear issues, with email + RSS built in. For indie SaaS founders.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${APP_NAME} — changelogs that ship themselves, from Linear & Vercel`,
  description:
    "A hosted public changelog auto-drafted from your merged PRs and shipped Linear issues. Built for indie SaaS founders. Email + RSS distribution included.",
  openGraph: {
    title: `${APP_NAME} — changelogs that ship themselves`,
    description: OG_DESCRIPTION,
    url: SITE_URL,
    siteName: APP_NAME,
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `${APP_NAME} — changelogs that ship themselves, drafted from your merged PRs & shipped Linear issues`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${APP_NAME} — changelogs that ship themselves`,
    description: OG_DESCRIPTION,
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
