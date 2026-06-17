import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { sql } from "drizzle-orm";
import { getDb, schema } from "@/lib/db";
import { waitlistInputSchema, emptyToNull } from "@/lib/waitlist";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = waitlistInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }
  const input = parsed.data;

  if (!process.env.DATABASE_URL) {
    return NextResponse.json(
      { error: "Waitlist is temporarily unavailable." },
      { status: 503 }
    );
  }

  try {
    const db = getDb();
    // Idempotent: re-submitting the same email is a no-op success, never a 500.
    await db
      .insert(schema.waitlistSignups)
      .values({
        id: randomUUID(),
        email: input.email,
        currentTool: emptyToNull(input.currentTool),
        source: emptyToNull(input.source),
        utmSource: emptyToNull(input.utmSource),
        utmMedium: emptyToNull(input.utmMedium),
        utmCampaign: emptyToNull(input.utmCampaign),
        referrer: emptyToNull(input.referrer),
      })
      .onConflictDoNothing({ target: schema.waitlistSignups.email });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("waitlist insert failed", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

// Lightweight count for the ops dashboard / quick checks. Not linked publicly.
export async function GET() {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ count: null });
  }
  try {
    const db = getDb();
    const rows = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(schema.waitlistSignups);
    return NextResponse.json({ count: rows[0]?.count ?? 0 });
  } catch {
    return NextResponse.json({ count: null }, { status: 500 });
  }
}
