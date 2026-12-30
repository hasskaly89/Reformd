"use client";

import { useState } from "react";

import { normaliseAuMobile, normaliseEmail } from "@/lib/lead";

const FIELD =
  "h-11 w-full rounded-lg border-0 bg-white px-3 text-base text-[#503F35] outline-none placeholder:text-[#503F35]/45 focus:ring-2 focus:ring-[#BFB8A8]";

/**
 * Preview-only Cecil Hills lead form for the form-right example.
 * Validates in the browser and never posts to a live endpoint.
 */
export function IntroFormRightLead({ id }: { id: string }) {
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

    if (!firstName || !lastName || !phone || !email) {
      setError("Please complete First Name, Last Name, Mobile and Email Address.");
      return;
    }
    setDone(true);
  }

  if (done) {
    return (
      <div id={id} data-intro-form className="mt-4 scroll-mt-6">
        <p className="text-base text-white">Preview</p>
      </div>
    );
  }

  return (
    <form id={id} data-intro-form onSubmit={onSubmit} className="mt-4 grid scroll-mt-6 gap-2.5" noValidate>
      <div className="grid gap-2.5 sm:grid-cols-2">
        <label className="sr-only" htmlFor={`${id}-firstName`}>
          First Name (Required)
        </label>
        <input
          id={`${id}-firstName`}
          name="firstName"
          autoComplete="given-name"
          placeholder="First Name (Required)"
          className={FIELD}
        />
        <label className="sr-only" htmlFor={`${id}-lastName`}>
          Last Name (Required)
        </label>
        <input
          id={`${id}-lastName`}
          name="lastName"
          autoComplete="family-name"
          placeholder="Last Name (Required)"
          className={FIELD}
        />
      </div>
      <label className="sr-only" htmlFor={`${id}-phone`}>
        Mobile (Required)
      </label>
      <input
        id={`${id}-phone`}
        name="phone"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="Mobile (Required)"
        className={FIELD}
      />
      <label className="sr-only" htmlFor={`${id}-email`}>
        Email Address (Required)
      </label>
      <input
        id={`${id}-email`}
        name="email"
        type="email"
        inputMode="email"
        autoComplete="email"
        placeholder="Email Address (Required)"
        className={FIELD}
      />
      {error && (
        <p role="alert" className="text-sm text-[#BFB8A8]">
          {error}
        </p>
      )}
      <button type="submit" className="btn mt-1 w-full bg-white text-[#503F35] hover:bg-[#BFB8A8]">
        GET MY $49 INTRO PACK
      </button>
      <p className="text-center text-xs leading-relaxed text-white/85">
        By submitting, you agree to receive texts and emails from Reformd Pilates about your offer. Reply STOP to opt out.
      </p>
      <p className="text-center text-xs text-[#BFB8A8]">New clients only · No lock-in</p>
    </form>
  );
}
