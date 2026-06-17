/**
 * Health check. Returns 200 with basic status. Used by the e2e smoke test and
 * handy for uptime monitors.
 */
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json({ status: "ok", service: "aimhuge-training-starter" });
}
