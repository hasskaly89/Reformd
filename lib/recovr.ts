/**
 * Recovr (recovr.com) lead push: POST /v1/leads.
 *
 * Recovr matches the person to an existing client by email (or phone + first
 * name), otherwise adds them to the Leads board, and starts the location's
 * "Lead received" workflows once (that's where the intro-offer SMS lives).
 * It then tracks the lead against Mindbody attendance: new -> visited -> member.
 *
 * Server-only env. Each Recovr token belongs to ONE location, so each studio
 * needs its own (SLUG = CECIL_HILLS | KINGS_PARK):
 *   RECOVR_TOKEN_<SLUG>   Personal access token (rcvr_sk_...), made by an owner or
 *                         manager in Recovr > Account > API, with `clients:write`
 *                         and `contact_details:read`. Mark it Sensitive in Vercel.
 *   RECOVR_API_BASE       Optional override (default https://retention-backend.recovr.com/v1).
 * Docs: https://retention-backend.recovr.com/v1/docs
 */

import { cameFrom, type Attribution } from "@/lib/attribution";
import type { Studio } from "@/lib/constants";

const API = process.env.RECOVR_API_BASE || "https://retention-backend.recovr.com/v1";

const envKey = (slug: string) => slug.toUpperCase().replace(/-/g, "_");

/** The studio's Recovr token, or null when Recovr isn't set up for it. */
export function recovrToken(slug: string): string | null {
  const token = process.env[`RECOVR_TOKEN_${envKey(slug)}`];
  return token && token.trim() ? token.trim() : null;
}

export type RecovrLead = {
  firstName: string;
  /** Everything after the first word of the full name; may be empty */
  lastName?: string;
  phone: string; // E.164
  email?: string;
  studio: Studio;
  offerUrl: string;
  page: string;
  /** Ad tags from the visit (utm_*, fbclid, gclid), already cleaned */
  tags?: Attribution;
};

/** Add the lead in Recovr. Throws on failure, so the caller can fall back. */
export async function pushLeadToRecovr(token: string, lead: RecovrLead): Promise<{ leadId: number; created: boolean }> {
  const submittedAt = new Date().toISOString();
  const form = lead.page.startsWith("/studios/") ? "studio page form" : "intro offer pop-up";
  // One id per submission: a network retry adds the lead once, a genuine second enquiry still counts.
  const externalId = `web-${lead.studio.slug}-${crypto.randomUUID()}`;

  const res = await fetch(`${API}/leads`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Accept: "application/json",
      "Idempotency-Key": externalId,
    },
    body: JSON.stringify({
      external_id: externalId,
      first_name: lead.firstName,
      ...(lead.lastName ? { last_name: lead.lastName } : {}),
      phone: lead.phone,
      ...(lead.email ? { email: lead.email } : {}),
      submitted_at: submittedAt,
      // The owner's Google leads sheet (tools/leads-sheet/Code.gs) finds website leads by this "Website" prefix.
      // Renaming it means updating fromNewSite() and channel() there too.
      source_label: `Website ${form}`,
      fields: {
        Offer: "Intro offer: 4 classes for $49",
        Studio: lead.studio.shortName,
        "Website page": lead.page || "/",
        "Offer link": lead.offerUrl,
        "SMS and email consent": "Yes, ticked on the website form",
        // Where they came from. The sheet and Recovr reports can split "Meta ad" from other website leads.
        // source_label above stays the same, so Recovr workflows keyed on it are unaffected.
        "Came from": cameFrom(lead.tags || {}),
        ...(lead.tags?.utm_campaign ? { "Ad campaign": lead.tags.utm_campaign } : {}),
        ...(lead.tags?.utm_content ? { "Ad": lead.tags.utm_content } : {}),
        ...(lead.tags?.landing_page ? { "Landing page": lead.tags.landing_page } : {}),
      },
    }),
    signal: AbortSignal.timeout(10_000),
    cache: "no-store",
  });

  const data = (await res.json().catch(() => ({}))) as {
    data?: { lead_id: number; created: boolean };
    error?: { code?: string; message?: string };
  };
  if (!res.ok || !data.data) {
    throw new Error(`Recovr lead failed (${res.status}${data.error?.code ? ` ${data.error.code}` : ""})`);
  }
  return { leadId: data.data.lead_id, created: data.data.created };
}
