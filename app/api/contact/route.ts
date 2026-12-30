import { NextResponse } from "next/server";

import { contactFormEnabled, sendContactEmail } from "@/lib/contact";
import { STUDIOS, type StudioSlug } from "@/lib/constants";
import { normaliseEmail } from "@/lib/lead";

/** Contact form -> the chosen studio's inbox (see lib/contact.ts). */
const isStudio = (s: unknown): s is StudioSlug => s === "cecil-hills" || s === "kings-park";
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const bad = (error: string) => NextResponse.json({ ok: false, error }, { status: 422 });

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }
  // Honeypot: real people never fill the hidden "company" field.
  if (str(body.company, 200)) return NextResponse.json({ ok: true });

  const name = str(body.fullName, 120).replace(/\s+/g, " ");
  const email = normaliseEmail(str(body.email, 200));
  const phone = str(body.phone, 30);
  const message = str(body.message, 5000);
  if (!name) return bad("Please add your full name.");
  if (!email) return bad("Please add a valid email so we can reply.");
  if (!isStudio(body.studio)) return bad("Please choose a studio.");
  if (message.length < 2) return bad("Please write your message.");
  if (!contactFormEnabled()) return NextResponse.json({ ok: false, fallback: true }, { status: 503 });

  const studio = STUDIOS[body.studio];
  try {
    await sendContactEmail({
      to: studio.email,
      replyTo: email,
      subject: `Website message: ${name} (${studio.shortName})`,
      text: [`From: ${name}`, `Email: ${email}`, phone ? `Phone: ${phone}` : "", `Studio: ${studio.shortName}`, "", message, "", "Sent from the contact form on reformdpilates.com.au. Reply to this email to answer them."]
        .filter((l, i) => l || i > 3)
        .join("\n"),
    });
  } catch {
    return NextResponse.json({ ok: false, fallback: true }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
