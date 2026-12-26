import { NextResponse, type NextRequest } from "next/server";

import { STUDIO_COOKIE, isStudioSlug } from "@/lib/studio-cookie";

/**
 * Remember the studio a visitor lands on (/studios/x, /schedule/x, /pricing?studio=x)
 * and skip the "choose your studio" step on /schedule once it's known.
 */
export function middleware(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;
  const known = req.cookies.get(STUDIO_COOKIE)?.value;

  if (pathname === "/schedule" && isStudioSlug(known)) {
    const url = req.nextUrl.clone();
    url.pathname = `/schedule/${known}`;
    const res = NextResponse.redirect(url, 307);
    res.headers.set("Cache-Control", "private, no-store");
    return res;
  }

  const fromPath = pathname.match(/^\/(?:studios|schedule)\/([a-z-]+)/)?.[1];
  const fromQuery = pathname === "/pricing" ? searchParams.get("studio") : null;
  const slug = isStudioSlug(fromPath) ? fromPath : isStudioSlug(fromQuery) ? fromQuery : undefined;
  const res = NextResponse.next();
  // Only a real page load counts. Next.js prefetches linked pages in the background (and strips its
  // own prefetch headers before middleware), so those are told apart by the browser's Sec-Fetch-Dest.
  // In-site navigation is remembered client-side (lib/studio-pref.ts).
  const pageLoad = req.headers.get("sec-fetch-dest") === "document";
  if (slug && slug !== known && pageLoad) {
    res.cookies.set(STUDIO_COOKIE, slug, { path: "/", maxAge: 31_536_000, sameSite: "lax" });
  }
  return res;
}

export const config = {
  matcher: [
    "/schedule",
    "/pricing",
    "/schedule/cecil-hills",
    "/schedule/kings-park",
    "/studios/cecil-hills",
    "/studios/kings-park",
  ],
};
