"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { readStudio } from "@/lib/studio-pref";

/**
 * On a "choose your studio" page: skip straight to the visitor's studio when it's already known.
 * Middleware does this for direct visits; this covers in-site navigation from a prefetched link.
 */
/** `base` is the path the studio slug is added to, e.g. "/schedule" -> "/schedule/kings-park". */
export function RememberedStudioRedirect({ base }: { base: string }) {
  const router = useRouter();
  useEffect(() => {
    const slug = readStudio();
    if (slug) router.replace(`${base}/${slug}`);
  }, [router, base]);
  return null;
}
