"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { StudioOfferForm } from "@/components/sections/studio-offer-form";
import type { Studio } from "@/lib/constants";
import { IS_PREVIEW } from "@/lib/site-env";
import { track } from "@/lib/tracking";

const MOBILE = "(max-width: 1023px)";
/** Version B on the preview (?offer=auto): the sheet also opens by itself after this long. */
const AUTO_DELAY_MS = 15_000;
const AUTO_KEY = "rf-offer-sheet-dismissed";

/**
 * The $49 form. On desktop it sits inline beside the heading, as before.
 * On phones it lives in a bottom sheet that opens from the "Claim" button
 * (or any #claim link, e.g. the sticky booking bar). There is still only
 * one form and one #claim on the page.
 */
export function StudioOfferSheet({ studio, className = "" }: { studio: Studio; className?: string }) {
  const [open, setOpen] = useState(false);
  /** "offer" = the simple first step (just the offer and one button); "details" = the form. */
  const [step, setStep] = useState<"offer" | "details">("offer");
  const sheetRef = useRef<HTMLDivElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  const isMobile = () => typeof window !== "undefined" && window.matchMedia(MOBILE).matches;

  const openSheet = useCallback(
    (trigger: "tap" | "auto", first: "offer" | "details" = "offer") => {
      if (!isMobile()) return;
      lastTrigger.current = document.activeElement as HTMLElement | null;
      setStep(first);
      setOpen(true);
      void track("offer_sheet_open", { studio: studio.slug, trigger });
    },
    [studio.slug],
  );

  const close = useCallback(() => {
    setOpen(false);
    try {
      sessionStorage.setItem(AUTO_KEY, "1");
    } catch {}
    lastTrigger.current?.focus?.();
  }, []);

  // Any "#claim" link (claim button, sticky booking bar, closing CTA) opens the sheet on phones.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a[href="#claim"]');
      if (!a || !isMobile()) return;
      e.preventDefault();
      // A button that already says "Claim" goes straight to details; anything else shows the offer first.
      openSheet("tap", a.hasAttribute("data-claim-direct") ? "details" : "offer");
    };
    document.addEventListener("click", onClick, true);
    if (window.location.hash === "#claim") openSheet("tap");
    return () => document.removeEventListener("click", onClick, true);
  }, [openSheet]);

  // Version B (preview only): open by itself after a short wait, once per visit.
  useEffect(() => {
    if (!IS_PREVIEW) return;
    if (new URLSearchParams(window.location.search).get("offer") !== "auto") return;
    try {
      if (sessionStorage.getItem(AUTO_KEY)) return;
    } catch {}
    const t = window.setTimeout(() => openSheet("auto"), AUTO_DELAY_MS);
    return () => window.clearTimeout(t);
  }, [openSheet]);

  // While open on a phone: Esc closes, page behind doesn't scroll, focus moves into the form.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onResize = () => !isMobile() && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => {
      const target = step === "details" ? sheetRef.current?.querySelector<HTMLInputElement>("#claim input") : sheetRef.current?.querySelector<HTMLButtonElement>("[data-offer-claim]");
      target?.focus();
    }, 250);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = prev;
      window.clearTimeout(t);
    };
  }, [open, close, step]);

  const toDetails = () => {
    setStep("details");
    void track("offer_sheet_claim", { studio: studio.slug });
  };

  return (
    <>
      {/* Dimmed page behind the sheet (phones only) */}
      <div
        aria-hidden
        onClick={close}
        className={`fixed inset-0 z-40 bg-charcoal/50 transition-opacity duration-200 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <div
        ref={sheetRef}
        role={open ? "dialog" : undefined}
        aria-modal={open ? true : undefined}
        aria-label={open ? `4 classes for $49 at ${studio.shortName}` : undefined}
        className={`fixed inset-x-0 bottom-0 z-50 max-h-[92vh] overflow-y-auto rounded-t-2xl bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-12px_40px_-12px_rgba(42,37,32,0.35)] transition-transform duration-300 ease-out lg:static lg:z-auto lg:max-h-none lg:translate-y-0 lg:overflow-visible lg:rounded-none lg:bg-transparent lg:pb-0 lg:shadow-none lg:transition-none ${className} ${
          open ? "translate-y-0" : "invisible translate-y-full lg:visible"
        }`}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between bg-white px-6 pt-3 lg:hidden">
          <span aria-hidden className="mx-auto h-1.5 w-12 rounded-full bg-brown/20" />
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-3 top-2 inline-flex h-11 w-11 items-center justify-center text-2xl leading-none text-charcoal/70"
          >
            ×
          </button>
        </div>
        {/* Step 1 (phones): just the offer and one button */}
        {step === "offer" && (
          <div className="px-6 pb-8 pt-2 text-center lg:hidden">
            <p className="eyebrow">New to Reformd {studio.shortName}?</p>
            <p className="mt-3 font-display text-4xl font-semibold uppercase leading-none text-brown">4 classes for $49</p>
            <p className="mt-3 text-sm text-charcoal/75">Any class, any time · 14 days from first use · no lock-in</p>
            <button type="button" data-offer-claim onClick={toDetails} className="btn btn-primary mt-6 w-full">
              Claim 4 classes →
            </button>
            <button type="button" onClick={close} className="mt-3 inline-flex min-h-[44px] items-center text-sm text-charcoal/70 underline underline-offset-4">
              No thanks
            </button>
          </div>
        )}
        {/* Step 2 on phones (and always inline on desktop): the details form */}
        <div className={step === "offer" ? "hidden lg:block" : undefined}>
          {step === "details" && (
            <button type="button" onClick={() => setStep("offer")} className="ml-4 inline-flex min-h-[44px] items-center px-2 text-sm text-charcoal/70 lg:hidden">
              ← Back
            </button>
          )}
          <StudioOfferForm studio={studio} />
        </div>
      </div>
    </>
  );
}
