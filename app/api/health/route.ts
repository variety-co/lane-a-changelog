import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "lane-a-changelog",
    hasDb: Boolean(process.env.DATABASE_URL),
    version: process.env.NEXT_PUBLIC_APP_VERSION ?? "dev",
  });
}
