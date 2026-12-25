import { NextResponse, type NextRequest } from "next/server";
import { GA4_ID } from "@/lib/tracking";

import { STUDIOS, type StudioSlug } from "@/lib/constants";

/**
 * Branded short links for SMS and email, e.g. reformdpilates.com.au/49ch.
 * Each one redirects (302, so the destination can change later) to that
 * studio's $49 intro offer on Mindbody and records the click in GA4 as
 * `short_link_click`.
 *
 * Tracking uses GA4's Measurement Protocol from the server, so it works even
 * though the visitor never loads a page here. It needs two Vercel variables:
 * NEXT_PUBLIC_GA4_ID (already set) and GA4_API_SECRET (GA4 > Admin > Data
 * streams > Website > Measurement Protocol API secrets). Without them the
 * redirect still works; the click is only written to the Vercel log.
 *
 * Add `?src=email` (or any word) to tell channels apart; the default is "sms".
 */
export const SHORT_LINKS = {
  "49ch": { studio: "cecil-hills", offer: "intro_49" },
  "49kp": { studio: "kings-park", offer: "intro_49" },
} as const satisfies Record<string, { studio: StudioSlug; offer: "intro_49" }>;

export type ShortLinkCode = keyof typeof SHORT_LINKS;

function destination(code: ShortLinkCode): string {
  return STUDIOS[SHORT_LINKS[code].studio].mindbody.introOfferUrl;
}

/** GA4 send result, exposed as the X-Track header so a deploy can be checked from outside (no secret is revealed). */
type TrackResult = "off" | `sent-${number}` | "error";

async function trackClick(code: ShortLinkCode, src: string): Promise<TrackResult> {
  const id = GA4_ID;
  const secret = process.env.GA4_API_SECRET;
  const params = { link: code, studio: SHORT_LINKS[code].studio, offer: SHORT_LINKS[code].offer, src };
  console.log("short_link_click", JSON.stringify(params));
  if (!id || !secret) return "off";
  try {
    const res = await fetch(
      `https://www.google-analytics.com/mp/collect?measurement_id=${encodeURIComponent(id)}&api_secret=${encodeURIComponent(secret)}`,
      {
        method: "POST",
        body: JSON.stringify({
          // No visitor cookie on a bare redirect, so each click is its own anonymous client.
          client_id: `${Date.now()}.${Math.floor(Math.random() * 1e9)}`,
          // session_id + engagement_time_msec let GA4 show the event in Realtime, not only next-day reports.
          events: [
            {
              name: "short_link_click",
              params: { ...params, session_id: String(Math.floor(Date.now() / 1000)), engagement_time_msec: 1 },
            },
          ],
        }),
        signal: AbortSignal.timeout(1500),
      },
    );
    return `sent-${res.status}`;
  } catch (err) {
    console.error("short_link_click GA4 send failed", err);
    return "error";
  }
}

export async function shortLinkRedirect(code: ShortLinkCode, req: NextRequest) {
  const raw = req.nextUrl.searchParams.get("src") ?? "sms";
  const src = raw.toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 30) || "sms";
  const track = await trackClick(code, src);
  return NextResponse.redirect(destination(code), {
    status: 302,
    headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex", "X-Track": track },
  });
}
