import { NextRequest, NextResponse } from "next/server";
import { sendServerEvent } from "@/lib/meta-capi";

const seen = new Map<string, number>();
const WINDOW = 30_000;

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anon";
  const now = Date.now();

  if (seen.size > 1000) {
    for (const [k, ts] of seen) {
      if (now - ts > WINDOW) seen.delete(k);
    }
  }

  const last = seen.get(ip);
  if (last && now - last < WINDOW) {
    return NextResponse.json({ meta_event_id: crypto.randomUUID() });
  }

  seen.set(ip, now);
  const eid = crypto.randomUUID();
  const source = req.headers.get("referer") || req.headers.get("origin") || "";

  sendServerEvent("PageView", {}, source, eid);

  return NextResponse.json({ meta_event_id: eid });
}
