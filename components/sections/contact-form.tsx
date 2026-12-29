"use client";

import Link from "next/link";
import { useState } from "react";

import { trackGa } from "@/components/layout/google-analytics";
import { STUDIO_LIST, STUDIOS, type StudioSlug } from "@/lib/constants";

const FIELD =
  "rounded-lg border border-brown/25 bg-white px-4 text-base font-normal text-charcoal outline-none focus:border-brown focus:ring-2 focus:ring-brown/20";
const LABEL = "grid gap-1.5 text-sm font-medium text-brown";

/** Contact form: emails the chosen studio (via /api/contact), reply goes straight to the visitor. */
export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "fallback">("idle");
  const [error, setError] = useState("");
  const [studio, setStudio] = useState<StudioSlug | "">("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = new FormData(e.currentTarget);
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(["fullName", "email", "phone", "studio", "message", "company"].map((k) => [k, form.get(k)]))),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setStatus("done");
        void trackGa("contact_form_submit", { studio: form.get("studio") });
      } else if (res.status === 422) {
        setStatus("idle");
        setError(data.error ?? "Please check your details.");
      } else setStatus("fallback");
    } catch {
      setStatus("fallback");
    }
  }

  const chosen = studio ? STUDIOS[studio] : null;

  if (status === "done")
    return (
      <div role="status" className="rounded-sm bg-white p-6 sm:p-8">
        <h3 className="text-2xl">Thanks, message sent.</h3>
        <p className="mt-2 text-charcoal/80">The {chosen?.shortName ?? "studio"} team will reply by email.</p>
      </div>
    );

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 rounded-sm bg-white p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={LABEL}>
          Full name
          <input name="fullName" required autoComplete="name" className={`h-12 ${FIELD}`} />
        </label>
        <label className={LABEL}>
          Email
          <input name="email" type="email" required autoComplete="email" inputMode="email" className={`h-12 ${FIELD}`} />
        </label>
        <label className={LABEL}>
          <span>
            Mobile <span className="font-normal text-charcoal/60">(optional)</span>
          </span>
          <input name="phone" type="tel" autoComplete="tel" inputMode="tel" className={`h-12 ${FIELD}`} />
        </label>
        <label className={LABEL}>
          Studio
          <select name="studio" required value={studio} onChange={(e) => setStudio(e.target.value as StudioSlug)} className={`h-12 ${FIELD}`}>
            <option value="" disabled>
              Choose a studio
            </option>
            {STUDIO_LIST.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.shortName}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className={LABEL}>
        Message
        <textarea name="message" required rows={5} className={`py-3 ${FIELD}`} />
      </label>
      {/* Honeypot: hidden from people, filled by bots */}
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
      {status === "fallback" && (
        <p role="alert" className="text-sm text-red-700">
          Sorry, that didn&rsquo;t send. Please email{" "}
          {(chosen ? [chosen] : STUDIO_LIST).map((s, i) => (
            <span key={s.slug}>
              {i > 0 && " or "}
              <a href={`mailto:${s.email}`} className="underline underline-offset-2">
                {s.email}
              </a>
            </span>
          ))}
          .
        </p>
      )}
      <button type="submit" disabled={status === "sending"} className="btn btn-primary justify-self-start">
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      <p className="text-xs text-charcoal/70">
        We only use your details to reply. See our{" "}
        <Link href="/privacy" className="underline underline-offset-2">
          privacy policy
        </Link>
        .
      </p>
    </form>
  );
}
