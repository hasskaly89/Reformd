"use client";

import Link from "next/link";
import { useEffect } from "react";

import { openOfferPopup } from "@/components/sections/intro-popup";

/**
 * Cecil Hills landing (preview): on phones, one "4 classes for $49" button
 * under the address. Tapping it opens the $49 offer pop-up. Any "#claim" link
 * on the page (the closing band, the mobile booking bar) opens it too, because
 * this layout has no inline form to scroll to.
 */
export function StudioOfferButton({ className = "", scheduleHref }: { className?: string; scheduleHref: string }) {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href="#claim"]');
      if (!a) return;
      e.preventDefault();
      openOfferPopup("link");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <div className={`mt-5 lg:hidden ${className}`} data-track-location="studio hero offer button">
      <button type="button" onClick={() => openOfferPopup("hero button")} aria-haspopup="dialog" className="btn btn-primary w-full">
        4 classes for $49 · Claim →
      </button>
      <p className="mt-2 text-center text-xs text-charcoal/70">New clients only · any class · 14 days from first use</p>
      <Link href={scheduleHref} className="btn btn-outline mt-3 w-full">
        View timetable
      </Link>
    </div>
  );
}
