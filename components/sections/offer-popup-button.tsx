"use client";

import type { ReactNode } from "react";

import { openOfferPopup } from "@/components/sections/intro-popup";
import type { StudioSlug } from "@/lib/constants";

/**
 * A $49 offer button for one studio, on every screen size: opens the details
 * form (pop-up), which then goes straight to that studio's Mindbody checkout.
 */
export function OfferPopupButton({
  studio,
  trigger,
  className = "btn btn-primary",
  label,
  children,
}: {
  studio: StudioSlug;
  trigger: string;
  className?: string;
  label?: string;
  children: ReactNode;
}) {
  return (
    <button type="button" onClick={() => openOfferPopup(trigger, studio)} aria-haspopup="dialog" aria-label={label} className={className}>
      {children}
    </button>
  );
}
