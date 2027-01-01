/**
 * Where a visitor came from, so a lead can say "Meta ad", "Google ad" or "no ad tag".
 *
 * Browser side: rememberAttribution() reads the ad tags on the landing URL (utm_*, fbclid, gclid)
 * and keeps the latest tagged visit for 30 days in localStorage. readAttribution() returns it for
 * the lead form. Nothing is sent anywhere except with the person's own form submission. No cookies,
 * no third-party scripts, and Meta's own tags and cookies are left alone.
 *
 * Server side: cleanAttribution() keeps only the known keys (short plain strings) and cameFrom()
 * turns them into one plain label for Recovr.
 */

export const ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
  "gclid",
] as const;

export type Attribution = Partial<Record<(typeof ATTRIBUTION_KEYS)[number] | "landing_page", string>>;

const STORAGE_KEY = "reformd-came-from";
const KEEP_DAYS = 30;

/** Call once per page view. Only a URL with ad tags replaces what's stored. */
export function rememberAttribution(): void {
  try {
    const params = new URLSearchParams(window.location.search);
    const tags: Attribution = {};
    ATTRIBUTION_KEYS.forEach((k) => {
      const v = params.get(k);
      if (v) tags[k] = v.slice(0, 150);
    });
    if (!Object.keys(tags).length) return;
    tags.landing_page = window.location.pathname.slice(0, 150);
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ at: Date.now(), tags }));
  } catch {
    // Private mode or storage blocked: the lead just goes without an ad tag.
  }
}

/** The stored ad tags, if still fresh. */
export function readAttribution(): Attribution | undefined {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null") as { at: number; tags: Attribution } | null;
    if (!saved || Date.now() - saved.at > KEEP_DAYS * 86_400_000) return undefined;
    return saved.tags;
  } catch {
    return undefined;
  }
}

/** Server: accept only known keys with short plain-text values. */
export function cleanAttribution(raw: unknown): Attribution {
  const out: Attribution = {};
  if (!raw || typeof raw !== "object") return out;
  const src = raw as Record<string, unknown>;
  [...ATTRIBUTION_KEYS, "landing_page" as const].forEach((k) => {
    const v = src[k];
    if (typeof v === "string") {
      const clean = v.replace(/[\u0000-\u001f\u007f<>]/g, "").trim().slice(0, 150);
      if (clean) out[k] = clean;
    }
  });
  return out;
}

/** One plain label: "Meta ad", "Google ad", "<source> / <medium>" or "No ad tag". */
export function cameFrom(a: Attribution): string {
  const src = (a.utm_source || "").toLowerCase();
  const medium = (a.utm_medium || "").toLowerCase();
  if (a.fbclid || /^(facebook|fb|instagram|ig|meta)$/.test(src)) return "Meta ad";
  if (a.gclid || (src === "google" && /^(cpc|ppc|paid)/.test(medium))) return "Google ad";
  if (src) return medium ? `${a.utm_source} / ${a.utm_medium}` : String(a.utm_source);
  return "No ad tag (typed in, Google search, social post or other)";
}
