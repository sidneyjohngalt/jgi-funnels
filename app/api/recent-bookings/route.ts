import { NextResponse } from "next/server";
import { ghlIsLive } from "@/lib/ghl";

export const dynamic = "force-dynamic";

export type RecentBooking = { who: string; seat: string; ago: string };

/**
 * Recent bookings for the "just booked" pop-up on the booking step.
 *
 * Rule (27 Nov): only real bookings are ever shown on the live site, with no names, and nothing is invented.
 * Preview deploys only (never production): sample items so the design can be judged.
 * Live: returns nothing until the GHL read is wired (TODO: opportunities in Call Booked or NDA Signed in the
 * last 14 days, with Investor segment and Class interest, phrased as "A family office · Platinum seat · 2 hours ago").
 */
export async function GET() {
  // Samples only ever appear on preview deploys (and locally), never on the production site, even in dry-run.
  const isPreview = process.env.VERCEL_ENV !== "production";
  if (!ghlIsLive() && isPreview) {
    const sample: RecentBooking[] = [
      { who: "A family office", seat: "Platinum", ago: "2 hours ago" },
      { who: "A financial advisor", seat: "Gold", ago: "5 hours ago" },
      { who: "A private individual", seat: "Silver", ago: "yesterday" },
      { who: "An angel investor", seat: "Platinum", ago: "yesterday" },
    ];
    return NextResponse.json({ mode: "sample", items: sample });
  }
  return NextResponse.json({ mode: "live", items: [] as RecentBooking[] });
}
