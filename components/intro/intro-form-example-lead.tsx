"use client";

import { useState } from "react";

import { normaliseAuMobile, normaliseEmail } from "@/lib/lead";

const FIELD =
  "h-11 w-full rounded-lg border-0 bg-white px-3 text-base text-[#503F35] outline-none placeholder:text-[#503F35]/45 focus:ring-2 focus:ring-[#BFB8A8]";

/**
 * Preview-only Cecil Hills lead form. Validates in the browser and never
 * posts to Recovr, WordPress, /api/lead, or any other live endpoint.
 */
export function IntroFormExampleLead() {
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = new FormData(e.currentTarget);
    const firstName = String(form.get("firstName") ?? "").trim();
    const lastName = String(form.get("lastName") ?? "").trim();
    const phone = normaliseAuMobile(String(form.get("phone") ?? ""));
    const email = normaliseEmail(String(form.get("email") ?? ""));

    if (!firstName) {
      setError("Please add your first name.");
      return;
    }
    if (!lastName) {
      setError("Please add your last name.");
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
    setDone(true);
  }

  if (done) {
    return (
      <div className="mt-5 rounded-2xl bg-white/10 p-4">
        <p className="text-lg text-white">Preview only. Your details were not sent.</p>
        <p className="mt-2 text-sm text-white/80">This example does not create a lead.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-4 grid gap-2.5" noValidate>
      <div className="grid gap-2.5 sm:grid-cols-2">
        <label className="sr-only" htmlFor="firstName">
          First Name
        </label>
        <input id="firstName" name="firstName" autoComplete="given-name" placeholder="First Name" className={FIELD} />
        <label className="sr-only" htmlFor="lastName">
          Last Name
        </label>
        <input id="lastName" name="lastName" autoComplete="family-name" placeholder="Last Name" className={FIELD} />
      </div>
      <label className="sr-only" htmlFor="phone">
        Mobile
      </label>
      <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="Mobile" className={FIELD} />
      <label className="sr-only" htmlFor="email">
        Email Address
      </label>
      <input id="email" name="email" type="email" inputMode="email" autoComplete="email" placeholder="Email Address" className={FIELD} />
      {error && (
        <p role="alert" className="text-sm text-[#BFB8A8]">
          {error}
        </p>
      )}
      <button type="submit" className="btn mt-1 w-full bg-white text-[#503F35] hover:bg-[#BFB8A8]">
        Get my $49 intro pack
      </button>
      <p className="text-center text-xs leading-relaxed text-white/85">
        By submitting, you agree to receive texts and emails from Reformd Pilates about your offer. Reply STOP to opt out.
      </p>
      <p className="text-center text-xs text-[#BFB8A8]">New clients only · No lock-in</p>
    </form>
  );
}
