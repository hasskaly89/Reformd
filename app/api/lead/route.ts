import { NextResponse } from "next/server";

import { STUDIOS, type StudioSlug } from "@/lib/constants";
import { cameFrom, cleanAttribution } from "@/lib/attribution";
import { normaliseAuMobile, normaliseEmail } from "@/lib/lead";
import { pdwiseConfig, pushLeadToPdWise } from "@/lib/pdwise";
import { pushLeadToRecovr, recovrToken } from "@/lib/recovr";

/**
 * Intro-offer lead capture -> CRM. The first one configured for the studio wins:
 *
 * 0. Recovr API (the CRM Reformd is moving to): adds the lead and starts the
 *    location's "Lead received" workflows, which send the SMS (see lib/recovr.ts).
 * 1. PD Wise API: upsert the contact and open an opportunity in the
 *    studio pipeline's "No Purchase" stage (see lib/pdwise.ts for env vars).
 *    A PD Wise workflow on that stage / the `website-intro-offer` tag sends the SMS.
 * 2. CRM_WEBHOOK_URL (fallback): posts the lead to a PD Wise inbound webhook.
 * If neither is set, or both fail, the route returns `fallback: true` and the
 * form shows the direct "claim now" link, so no visitor is stuck.
 */

const isStudio = (s: unknown): s is StudioSlug =>
  s === "cecil-hills" || s === "kings-park";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request" },
      { status: 400 },
    );
  }

  // Honeypot: real people never fill the hidden "company" field.
  if (typeof body.company === "string" && body.company.trim())
    return NextResponse.json({ ok: true });

  // Full name (all forms since 27 Dec); older clients may still send firstName only.
  const rawName = (
    typeof body.fullName === "string"
      ? body.fullName
      : typeof body.firstName === "string"
        ? body.firstName
        : ""
  )
    .trim()
    .replace(/\s+/g, " ")
    .slice(0, 120);
  const [firstName = "", ...rest] = rawName ? rawName.split(" ") : [];
  const lastName = rest.join(" ");
  const phone =
    typeof body.phone === "string" ? normaliseAuMobile(body.phone) : null;
  const rawEmail = typeof body.email === "string" ? body.email.trim() : "";
  const email = rawEmail ? normaliseEmail(rawEmail) : null;
  if (!firstName)
    return NextResponse.json(
      { ok: false, error: "Please add your full name." },
      { status: 422 },
    );
  if (!phone)
    return NextResponse.json(
      {
        ok: false,
        error: "Please use an Australian mobile, e.g. 0412 345 678.",
      },
      { status: 422 },
    );
  if ((rawEmail || body.requireEmail === true) && !email)
    return NextResponse.json(
      { ok: false, error: "Please check your email address." },
      { status: 422 },
    );
  if (!isStudio(body.studio))
    return NextResponse.json(
      { ok: false, error: "Please choose a studio." },
      { status: 422 },
    );
  if (body.consent !== true)
    return NextResponse.json(
      { ok: false, error: "Please agree to receive the SMS." },
      { status: 422 },
    );

  const studio = STUDIOS[body.studio];
  const page = typeof body.page === "string" ? body.page.slice(0, 200) : "";
  const tags = cleanAttribution(body.cameFrom);
  const offerUrl =
    process.env[
      `INTRO_OFFER_SMS_URL_${studio.slug.toUpperCase().replace("-", "_")}`
    ] || studio.mindbody.introOfferUrl;

  // 0. Recovr: lead + "Lead received" workflows
  const recovr = recovrToken(studio.slug);
  if (recovr) {
    try {
      await pushLeadToRecovr(recovr, {
        firstName,
        lastName,
        phone,
        email: email ?? undefined,
        studio,
        offerUrl,
        page,
        tags,
      });
      return NextResponse.json({ ok: true });
    } catch (err) {
      console.error("Recovr lead push failed", err);
      // fall through to PD Wise or the webhook, if set
    }
  }

  // 1. PD Wise API: contact + "No Purchase" opportunity
  const pdwise = pdwiseConfig(studio.slug);
  if (pdwise) {
    try {
      await pushLeadToPdWise(pdwise, {
        firstName,
        lastName,
        phone,
        email: email ?? undefined,
        studio,
        offerUrl,
        page,
      });
      return NextResponse.json({ ok: true });
    } catch (err) {
      console.error("PD Wise lead push failed", err);
      // fall through to the webhook, if there is one
    }
  }

  // 2. Inbound webhook
  const webhook = process.env.CRM_WEBHOOK_URL;
  if (!webhook)
    return NextResponse.json(
      { ok: false, fallback: true },
      { status: recovr || pdwise ? 502 : 503 },
    );

  const payload = {
    first_name: firstName,
    last_name: lastName,
    phone,
    email: email ?? "",
    studio: studio.shortName,
    studio_slug: studio.slug,
    tags: ["website-intro-offer", `studio-${studio.slug}`, "no-purchase"],
    pipeline_stage: "No Purchase",
    offer: "Intro Offer | 4 for $49",
    offer_url: offerUrl,
    source: "website-popup",
    page,
    came_from: cameFrom(tags),
    ad_tags: tags,
    sms_consent: true,
    submitted_at: new Date().toISOString(),
  };

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`CRM responded ${res.status}`);
  } catch (err) {
    console.error("lead webhook failed", err);
    return NextResponse.json({ ok: false, fallback: true }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
