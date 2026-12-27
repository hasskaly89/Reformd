"use client";

import { useCallback, useEffect, useState } from "react";

import { StudioOfferForm } from "@/components/sections/studio-offer-form";
import type { Studio } from "@/lib/constants";
import { trackGa } from "@/components/layout/google-analytics";

const MOBILE = "(max-width: 1023px)";

/**
 * The $49 form, one form and one #claim on the page.
 * Desktop: always shown inline beside the heading, as live.
 * Phones: a "Claim" button on the first screen. Tapping it opens the form in
 * place (nothing covers the page) and moves focus to the first field. Any other
 * "#claim" link (sticky booking bar, closing CTA) opens it too and scrolls to it.
 */
export function StudioOfferSheet({ studio, className = "", phoneOnly = false }: { studio: Studio; className?: string; phoneOnly?: boolean }) {
  const [open, setOpen] = useState(false);

  const reveal = useCallback(
    (trigger: "hero button" | "link") => {
      setOpen(true);
      void trackGa("offer_form_open", { studio: studio.slug, trigger });
      // After React shows the form: bring it into view and put the cursor in the first field.
      window.setTimeout(() => {
        const form = document.getElementById("claim");
        form?.scrollIntoView({ behavior: "smooth", block: "start" });
        form?.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
      }, 60);
    },
    [studio.slug],
  );

  // Other "#claim" links on phones: open the form first, then scroll to it.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a[href="#claim"]');
      if (!a || !window.matchMedia(MOBILE).matches) return;
      e.preventDefault();
      reveal("link");
    };
    document.addEventListener("click", onClick, true);
    if (window.location.hash === "#claim" && window.matchMedia(MOBILE).matches) reveal("link");
    return () => document.removeEventListener("click", onClick, true);
  }, [reveal]);

  return (
    <div className={`max-lg:mt-5 ${phoneOnly ? "lg:hidden" : ""} ${className}`}>
      {/* Phones, before tapping: one clear button */}
      {!open && (
        <div className="lg:hidden">
          <button type="button" onClick={() => reveal("hero button")} aria-controls="claim" aria-expanded={false} className="btn btn-primary w-full">
            4 classes for $49 · Claim →
          </button>
          <p className="mt-2 text-center text-xs text-charcoal/70">New clients only · any class · 14 days from first use</p>
        </div>
      )}
      {/* The form: always on desktop; on phones once the button is tapped */}
      <div className={open ? undefined : "hidden lg:block"}>
        <StudioOfferForm studio={studio} />
      </div>
    </div>
  );
}
