"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { BOXING_DAY, boxingDayLive, boxingDayShowable } from "@/lib/promo";

/**
 * Tap banner above the header while the Boxing Day membership offer runs.
 * Goes to the memberships on the studio's pricing page (or the studio chooser
 * on pages that aren't about one studio). Hides itself at BOXING_DAY.endsAt,
 * even on a page that was built before then.
 */
export function PromoBanner() {
  const pathname = usePathname() ?? "/";
  const studio = pathname.includes("kings-park") ? "kings-park" : pathname.includes("cecil-hills") ? "cecil-hills" : null;
  const showable = studio ? boxingDayShowable(studio) : boxingDayShowable("cecil-hills") || boxingDayShowable("kings-park");
  const [live, setLive] = useState(true);

  useEffect(() => {
    const check = () => setLive(boxingDayLive());
    check();
    const t = window.setInterval(check, 60_000);
    return () => window.clearInterval(t);
  }, []);

  if (!showable || !live || pathname.startsWith("/api")) return null;

  return (
    <Link
      href={studio ? `/pricing/${studio}#memberships` : "/pricing"}
      className="flex min-h-[44px] items-center justify-center gap-2 bg-brown px-4 py-2 text-center text-sm font-medium text-cream hover:bg-charcoal"
    >
      <span>
        <strong className="font-semibold">{BOXING_DAY.name}</strong>
        <span className="hidden sm:inline"> on 6 and 12-month memberships</span> · {BOXING_DAY.endsLabel}
      </span>
      <span aria-hidden>→</span>
    </Link>
  );
}
