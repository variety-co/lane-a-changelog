import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME ?? "Shiplog";

export const metadata: Metadata = {
  title: `${APP_NAME} — changelogs that ship themselves, from Linear & Vercel`,
  description:
    "A hosted public changelog auto-drafted from your merged PRs and shipped Linear issues. Built for indie SaaS founders. Email + RSS distribution included.",
  openGraph: {
    title: `${APP_NAME} — changelogs that ship themselves`,
    description:
      "Hosted changelog auto-drafted from merged PRs and shipped Linear issues, with email + RSS built in. For indie SaaS founders.",
    type: "website",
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
