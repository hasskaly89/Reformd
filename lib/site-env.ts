import { SITE_URL } from "@/lib/constants";

/**
 * Search engine indexing (robots.txt + the robots meta tag on every page).
 *
 * Automatic: ON only for a Vercel *production* build whose production domain
 * is the real site. Vercel sets VERCEL_PROJECT_PRODUCTION_URL to the project's
 * shortest production custom domain (or its *.vercel.app domain if none), so
 * this flips on by itself once reformdpilates.com.au is attached at cutover.
 *
 * Previews and local builds are always blocked, whatever is set.
 * Manual override for production: ALLOW_INDEXING=true or ALLOW_INDEXING=false.
 */
const SITE_HOST = new URL(SITE_URL).host; // www.reformdpilates.com.au
const REAL_HOSTS = [SITE_HOST, SITE_HOST.replace(/^www\./, "")];

function indexingAllowed(): boolean {
  if (process.env.VERCEL_ENV !== "production") return false;
  const override = process.env.ALLOW_INDEXING;
  if (override === "true") return true;
  if (override === "false") return false;
  return REAL_HOSTS.includes(process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "");
}

export const ALLOW_INDEXING = indexingAllowed();

/** Vercel preview deployments (and local dev): show review tools. Never on production. */
export const IS_PREVIEW = process.env.NEXT_PUBLIC_VERCEL_ENV !== "production";
