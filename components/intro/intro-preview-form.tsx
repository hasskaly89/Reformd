"use client";

import Link from "next/link";
import { useState } from "react";

import { IntroBuyLink } from "@/components/intro/intro-shell";
import type { Studio } from "@/lib/constants";
import { introThankYouPath } from "@/lib/intro-landings";
import { normaliseAuMobile, normaliseEmail } from "@/lib/lead";

const FIELD =
  "h-12 w-full rounded-lg border border-brown/25 bg-white px-4 text-base font-normal text-charcoal outline-none focus:border-brown focus:ring-2 focus:ring-brown/20";

/**
 * Preview-only lead form. Validates in the browser and never posts to
 * Recovr, WordPress, /api/lead, or any other live endpoint.
 */
export function IntroPreviewForm({ studio }: { studio: Studio }) {
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const checkout = studio.mindbody.introOfferUrl;

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = new FormData(e.currentTarget);
    const fullName = String(form.get("fullName") ?? "")
      .trim()
      .replace(/\s+/g, " ");
    const phone = normaliseAuMobile(String(form.get("phone") ?? ""));
    const email = normaliseEmail(String(form.get("email") ?? ""));
    const consent = form.get("consent") === "on";

    if (!fullName) {
      setError("Please add your full name.");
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
    if (!consent) {
      setError("Please agree to receive texts and emails about this offer.");
      return;
    }
    setDone(true);
  }

  if (done) {
    return (
      <div id="claim" className="scroll-mt-20 rounded-sm bg-white p-6 shadow-[0_1px_0_rgba(79,62,51,0.08),0_18px_40px_-24px_rgba(79,62,51,0.45)] sm:p-8">
        <p className="eyebrow">Preview form</p>
        <h2 className="mt-3 text-2xl sm:text-3xl">Details were not sent.</h2>
        <p className="mt-3 text-base text-charcoal/75">
          This preview does not create a lead, send an SMS, or notify Recovr. To start, buy the intro pack on Mindbody.
        </p>
        <IntroBuyLink href={checkout} className="mt-6 w-full sm:w-auto">
          Buy 4 classes for $49
        </IntroBuyLink>
        <p className="mt-4 text-sm text-charcoal/70">
          <Link href={introThankYouPath(studio.slug)} className="font-medium text-brown underline underline-offset-4">
            Open the thank-you page
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div id="claim" className="scroll-mt-20 rounded-sm bg-white p-6 shadow-[0_1px_0_rgba(79,62,51,0.08),0_18px_40px_-24px_rgba(79,62,51,0.45)] sm:p-8">
      <p className="eyebrow">Optional follow-up</p>
      <h2 className="mt-3 text-2xl sm:text-3xl">Want the link by text?</h2>
      <p className="mt-2 text-sm text-charcoal/75">
        Buying now is the fastest way to start. This preview form checks your details and stops there. Nothing is saved.
      </p>

      <form onSubmit={onSubmit} className="mt-6 grid gap-4" noValidate>
        <label className="grid gap-1.5 text-sm font-medium text-brown">
          Full name
          <input name="fullName" required autoComplete="name" className={FIELD} />
        </label>
        <label className="grid gap-1.5 text-sm font-medium text-brown">
          Mobile
          <input name="phone" type="tel" inputMode="tel" required autoComplete="tel" placeholder="0412 345 678" className={FIELD} />
        </label>
        <label className="grid gap-1.5 text-sm font-medium text-brown">
          Email
          <input name="email" type="email" inputMode="email" required autoComplete="email" placeholder="you@example.com" className={FIELD} />
        </label>
        <label className="flex items-start gap-3 text-xs leading-relaxed text-charcoal/75">
          <input name="consent" type="checkbox" required className="mt-0.5 h-5 w-5 shrink-0 accent-brown" />
          <span>
            I agree to receive SMS and email from Reformd Pilates about this offer. Reply STOP to opt out. See our{" "}
            <Link href="/privacy" className="underline underline-offset-2">
              privacy policy
            </Link>
            .
          </span>
        </label>
        {error && (
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
        )}
        <button type="submit" className="btn btn-outline w-full text-base">
          Check my details
        </button>
        <p className="text-center text-xs text-charcoal/70">Preview only. Submitting does not create a lead.</p>
      </form>
    </div>
  );
}
