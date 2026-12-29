"use client";

import type { ReactNode } from "react";

import { openOfferPopup } from "@/components/sections/intro-popup";
import { STUDIOS, type StudioSlug } from "@/lib/constants";

/**
 * A $49 offer button for one studio.
 * Desktop: straight to that studio's Mindbody intro checkout (GA4 tracks the click as intro_offer_checkout).
 * Phones: opens the details form (pop-up), which then goes straight to the same checkout.
 * formOnly: opens the details form on every screen (studio pages).
 */
export function OfferPopupButton({
  studio,
  trigger,
  className = "btn btn-primary",
  label,
  formOnly = false,
  children,
}: {
  studio: StudioSlug;
  trigger: string;
  className?: string;
  label?: string;
  formOnly?: boolean;
  children: ReactNode;
}) {
  if (formOnly)
    return (
      <button type="button" onClick={() => openOfferPopup(trigger, studio)} aria-haspopup="dialog" aria-label={label} className={className}>
        {children}
      </button>
    );
  return (
    <>
      <a
        href={STUDIOS[studio].mindbody.introOfferUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className={`${className} max-lg:hidden`}
      >
        {children}
      </a>
      <button type="button" onClick={() => openOfferPopup(trigger, studio)} aria-haspopup="dialog" aria-label={label} className={`${className} lg:hidden`}>
        {children}
      </button>
    </>
  );
}
