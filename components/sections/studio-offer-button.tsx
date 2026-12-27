"use client";

import { useEffect } from "react";

import { openOfferPopup } from "@/components/sections/intro-popup";

/**
 * Studio landing pages (preview): desktop has no inline form, so any "#claim"
 * link there (the closing band) opens the $49 pop-up instead. Phones keep the
 * in-place form, which handles "#claim" itself.
 */
export function ClaimLinkFallback() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href="#claim"]');
      if (!a || !window.matchMedia("(min-width: 1024px)").matches) return;
      e.preventDefault();
      openOfferPopup("link");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
