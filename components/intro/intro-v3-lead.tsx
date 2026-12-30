"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { trackGa } from "@/components/layout/google-analytics";
import { trackMeta } from "@/components/layout/meta-pixel";
import type { StudioSlug } from "@/lib/constants";
import { introThankYouPath } from "@/lib/intro-landings";
import { normaliseAuMobile, normaliseEmail } from "@/lib/lead";

const FIELD =
  "h-11 w-full rounded-lg border-0 bg-white px-3 text-base text-[#503F35] outline-none placeholder:text-[#503F35]/45 focus:ring-2 focus:ring-[#BFB8A8]";

/**
 * PREVIEW STUB. Validates first name, mobile and email in the browser,
 * then opens the studio thank-you page. It never posts to Recovr, Point Dot,
 * /api/lead, or any other live endpoint, and it does not store the details.
 */
export function IntroV3Lead({ studio }: { studio: StudioSlug }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = new FormData(e.currentTarget);
    const firstName = String(form.get("firstName") ?? "").trim();
    const phone = normaliseAuMobile(String(form.get("phone") ?? ""));
    const email = normaliseEmail(String(form.get("email") ?? ""));

    if (!firstName) {
      setError("Please add your first name.");
      return;
    }
    if (!phone) {
      setError("Please use an Australian mobile, e.g. 0412 345 678.");
      return;
    }
    if (!email) {
      setError("Please check your email address.");
      return;
    }

    setSending(true);
    // Same Lead / generate_lead events as the live studio form and intro pop-up.
    // Nothing is sent to a CRM. Preview deploys leave the pixel and GA off.
    trackMeta("Lead", { content_name: "Intro v3 preview form", content_category: studio });
    await trackGa("generate_lead", {
      form: "intro v3 preview",
      studio,
      page_path: `/intro/${studio}/v3`,
    });
    router.push(introThankYouPath(studio));
  }

  return (
    <form id="claim" data-intro-form onSubmit={onSubmit} className="grid scroll-mt-4 gap-2" noValidate>
      <label className="sr-only" htmlFor="v3-firstName">
        First name
      </label>
      <input
        id="v3-firstName"
        name="firstName"
        autoComplete="given-name"
        placeholder="First name"
        className={FIELD}
      />
      <label className="sr-only" htmlFor="v3-phone">
        Mobile
      </label>
      <input
        id="v3-phone"
        name="phone"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="Mobile"
        className={FIELD}
      />
      <label className="sr-only" htmlFor="v3-email">
        Email
      </label>
      <input
        id="v3-email"
        name="email"
        type="email"
        inputMode="email"
        autoComplete="email"
        placeholder="Email"
        className={FIELD}
      />
      {error && (
        <p role="alert" className="text-sm text-[#BFB8A8]">
          {error}
        </p>
      )}
      <button type="submit" disabled={sending} className="btn mt-1 w-full bg-white text-[#503F35] hover:bg-[#BFB8A8]">
        GET MY $49 INTRO PACK
      </button>
      <p className="text-center text-[11px] leading-snug text-white/85">
        By submitting, you agree to receive texts and emails from Reformd Pilates about your offer. Reply STOP to opt out.
      </p>
      <p className="text-center text-xs text-[#BFB8A8]">New clients only · No lock-in</p>
    </form>
  );
}
