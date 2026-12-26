/**
 * Site-wide tracking: GA4 + Meta Pixel, with the visitor's traffic source
 * attached to every event so a click or lead can be tied back to Google,
 * Instagram, an ad, an email or an SMS.
 *
 * Production: real GA4 (G-5CXZSXGN77) and Meta Pixel (1571899406800868).
 * Previews and local dev: no third-party scripts; every event is logged to the
 * console as "[tracking]" and kept in window.__reformdEvents so it can be
 * checked before launch. Add ?tracking=live to a preview URL to load the real
 * tags in that tab (GA4 then sends with debug_mode, visible in DebugView).
 */
import { STUDIO_LIST, type StudioSlug } from "@/lib/constants";
import { IS_PREVIEW } from "@/lib/site-env";

/** Same GA4 property and Meta Pixel as the intro pages; env vars can override. */
export const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID || "G-5CXZSXGN77";
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "1571899406800868";

type Params = Record<string, string | number | boolean | undefined | null>;
type Fn = (...args: unknown[]) => void;
declare global {
  interface Window {
    gtag?: Fn;
    fbq?: Fn;
    __reformdEvents?: { event: string; params: Params; meta?: string }[];
  }
}

const LIVE_KEY = "rf_tracking_live";

/** Real tags load on production, or on a preview tab opened with ?tracking=live. */
export function tagsLive(): boolean {
  if (!IS_PREVIEW) return true;
  if (typeof window === "undefined") return false;
  try {
    const q = new URLSearchParams(window.location.search).get("tracking");
    if (q === "live") sessionStorage.setItem(LIVE_KEY, "1");
    if (q === "off") sessionStorage.removeItem(LIVE_KEY);
    return sessionStorage.getItem(LIVE_KEY) === "1";
  } catch {
    return false;
  }
}

/* ------------------------------------------------------------------ */
/* Attribution: where this visit came from, kept for the whole session */
/* ------------------------------------------------------------------ */

export type Attribution = {
  traffic_source: string;
  landing_page: string;
  referrer_host?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  click_id?: string;
};

const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
const CLICK_IDS = ["gclid", "gbraid", "wbraid", "fbclid", "ttclid", "msclkid"] as const;
const ATTR_KEY = "rf_attribution";

const SOCIAL: [RegExp, string][] = [
  [/(^|\.)instagram\.com$/, "instagram"],
  [/(^|\.)facebook\.com$|(^|\.)fb\.com$|(^|\.)fb\.me$/, "facebook"],
  [/(^|\.)tiktok\.com$/, "tiktok"],
  [/(^|\.)(x|twitter)\.com$|^t\.co$/, "x"],
  [/(^|\.)linkedin\.com$|^lnkd\.in$/, "linkedin"],
  [/(^|\.)youtube\.com$/, "youtube"],
  [/(^|\.)pinterest\./, "pinterest"],
];
const SEARCH: [RegExp, string][] = [
  [/(^|\.)google\./, "google"],
  [/(^|\.)bing\.com$/, "bing"],
  [/(^|\.)duckduckgo\.com$/, "duckduckgo"],
  [/(^|\.)yahoo\./, "yahoo"],
  [/(^|\.)ecosia\.org$/, "ecosia"],
];
const ALIASES: Record<string, string> = { ig: "instagram", insta: "instagram", fb: "facebook", tt: "tiktok" };
const PAID = /^(cpc|ppc|paid|paidsocial|paid_social|paid-social|ads?|display|cpm)$/;

/** One readable channel name, e.g. google_organic, google_ads, instagram, facebook_ads, email, sms, direct. */
export function classify(a: Omit<Attribution, "traffic_source" | "landing_page">): string {
  const src = a.utm_source ? (ALIASES[a.utm_source] ?? a.utm_source) : undefined;
  const med = a.utm_medium ?? "";
  if (a.click_id === "gclid" || a.click_id === "gbraid" || a.click_id === "wbraid") return "google_ads";
  if (/^e-?mail$|newsletter/.test(med) || src === "email") return "email";
  if (/^(sms|text)$/.test(med) || src === "sms") return "sms";
  if (src && PAID.test(med)) return `${src}_ads`;
  if (src && med === "organic") return `${src}_organic`;
  if (src) return src;
  if (a.click_id === "ttclid") return "tiktok";
  if (a.click_id === "msclkid") return "bing_ads";
  const host = a.referrer_host ?? "";
  const social = SOCIAL.find(([re]) => re.test(host))?.[1];
  if (a.click_id === "fbclid") return social === "instagram" ? "instagram" : "facebook";
  if (social) return social;
  const search = SEARCH.find(([re]) => re.test(host))?.[1];
  if (search) return `${search}_organic`;
  if (host) return `referral:${host}`;
  return "direct";
}

function readAttribution(): Attribution {
  const url = new URL(window.location.href);
  const fresh: Omit<Attribution, "traffic_source" | "landing_page"> = {};
  for (const k of UTM) {
    const v = url.searchParams.get(k);
    if (v) fresh[k] = v.toLowerCase().slice(0, 100);
  }
  const click = CLICK_IDS.find((k) => url.searchParams.get(k));
  if (click) fresh.click_id = click;
  let ref = "";
  try {
    ref = document.referrer ? new URL(document.referrer).host.replace(/^www\./, "") : "";
  } catch {}
  const internal = !ref || ref.endsWith("reformdpilates.com.au") || ref.endsWith("vercel.app") || ref.startsWith("localhost");
  if (!internal) fresh.referrer_host = ref;
  // Mindbody checkout pages send people back with no tags: that's not a new source.
  const returning = /mindbodyonline\.com$|mindbody\.io$/.test(ref);

  let stored: Attribution | null = null;
  try {
    stored = JSON.parse(sessionStorage.getItem(ATTR_KEY) ?? "null");
  } catch {}
  // Keep the session's source unless this page view arrives with new campaign tags.
  const newCampaign = !returning && !!(fresh.utm_source || fresh.utm_medium || fresh.click_id);
  if (stored && !newCampaign) return stored;

  const next: Attribution = {
    ...fresh,
    traffic_source: classify(fresh),
    landing_page: url.pathname,
  };
  try {
    sessionStorage.setItem(ATTR_KEY, JSON.stringify(next));
  } catch {}
  return next;
}

let cached: Attribution | null = null;
export function attribution(): Attribution | null {
  if (typeof window === "undefined") return null;
  return (cached ??= readAttribution());
}
/** Re-read on each client-side navigation (a tagged link inside the site is rare but possible). */
export function refreshAttribution() {
  cached = null;
  return attribution();
}

/* ------------------------------------------------------------------ */
/* Studio detection                                                   */
/* ------------------------------------------------------------------ */

export function studioFromUrl(href: string): StudioSlug | undefined {
  const id = href.match(/studioid=(\d+)/i)?.[1];
  if (id) return STUDIO_LIST.find((s) => s.mindbody.studioId === id)?.slug;
  return STUDIO_LIST.find((s) => href.includes(`/${s.slug}`))?.slug;
}

export function studioFromPage(): StudioSlug | undefined {
  if (typeof window === "undefined") return undefined;
  return studioFromUrl(window.location.pathname);
}

/* ------------------------------------------------------------------ */
/* Sending                                                            */
/* ------------------------------------------------------------------ */

function context(): Params {
  const a = attribution();
  return {
    page_path: typeof window === "undefined" ? undefined : window.location.pathname,
    ...(a ?? {}),
  };
}

const clean = (p: Params) => Object.fromEntries(Object.entries(p).filter(([, v]) => v !== undefined && v !== null && v !== ""));

/**
 * Send one event to GA4, and to Meta when `meta` names a Meta event.
 * Resolves once GA confirms (or after 800 ms), so it's safe to await before a redirect.
 */
export function track(event: string, params: Params = {}, meta?: { event: string; custom?: boolean }): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  const all = clean({ ...context(), ...params });

  window.__reformdEvents ??= [];
  window.__reformdEvents.push({ event, params: all, meta: meta?.event });
  if (IS_PREVIEW) console.info("[tracking]", event, all, meta ? `+ Meta ${meta.event}` : "");

  if (meta && window.fbq) {
    window.fbq(meta.custom ? "trackCustom" : "track", meta.event, {
      content_name: params.plan_name ?? params.button ?? params.form ?? event,
      content_category: all.studio,
      traffic_source: all.traffic_source,
      utm_campaign: all.utm_campaign,
      landing_page: all.landing_page,
    });
  }
  if (!window.gtag) return Promise.resolve();
  return new Promise((resolve) => {
    const done = () => resolve();
    window.gtag!("event", event, { ...all, transport_type: "beacon", event_callback: done });
    setTimeout(done, 800);
  });
}

/** Someone heading to a studio's $49 intro-offer checkout. Key event in GA4. */
export function introCheckoutEvent(href: string, location: string, button?: string) {
  return track(
    "intro_offer_checkout",
    { studio: studioFromUrl(href) ?? studioFromPage() ?? "unknown", product: "Intro Offer", button, location, link_url: href },
    { event: "InitiateCheckout" },
  );
}
