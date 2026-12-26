"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { STUDIO_COOKIE, isStudioSlug } from "@/lib/studio-cookie";
import type { StudioSlug } from "@/lib/constants";

/** The studio this visitor landed on or chose, from the rf_studio cookie (set by middleware or the pricing switch). */
export function readStudio(): StudioSlug | undefined {
  if (typeof document === "undefined") return undefined;
  const v = document.cookie.match(new RegExp(`(?:^|; )${STUDIO_COOKIE}=([^;]+)`))?.[1];
  return isStudioSlug(v) ? v : undefined;
}

const EVENT = "rf-studio";

export function rememberStudio(slug: StudioSlug) {
  document.cookie = `${STUDIO_COOKIE}=${slug}; Path=/; Max-Age=31536000; SameSite=Lax`;
  window.dispatchEvent(new Event(EVENT));
}

/** Re-read on every route change, so links update right after a studio is picked. Undefined until mounted. */
export function useRememberedStudio(): StudioSlug | undefined {
  const pathname = usePathname();
  const [slug, setSlug] = useState<StudioSlug | undefined>();
  useEffect(() => {
    // Visiting a studio's own page or timetable picks that studio.
    const here = pathname?.match(/^\/(?:studios|schedule)\/([a-z-]+)/)?.[1];
    if (isStudioSlug(here) && here !== readStudio()) rememberStudio(here);
    setSlug(readStudio());
  }, [pathname]);
  useEffect(() => {
    const update = () => setSlug(readStudio());
    window.addEventListener(EVENT, update);
    return () => window.removeEventListener(EVENT, update);
  }, []);
  return slug;
}

/** Where Book now / Timetable go: that studio's timetable, or the chooser when no studio is known. */
export const timetableHref = (slug?: StudioSlug) => (slug ? `/schedule/${slug}` : "/schedule");
