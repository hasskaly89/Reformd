"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { SOCIAL_LINKS, STUDIO_LIST } from "@/lib/constants";
import {
  GA4_ID,
  META_PIXEL_ID,
  introCheckoutEvent,
  refreshAttribution,
  studioFromPage,
  studioFromUrl,
  tagsLive,
  track,
} from "@/lib/tracking";
import { IS_PREVIEW } from "@/lib/site-env";

/**
 * GA4 + Meta Pixel for every page, and one click listener so no component needs wiring.
 *
 * Page views: GA4 sends page_view on load and on client-side navigation
 * (enhanced measurement, "page changes based on browser history events").
 * Meta PageView fires on load (init script) and on every route change here.
 *
 * Click events (GA4 name / Meta event):
 *   intro_offer_checkout  / InitiateCheckout   any link to a studio's $49 checkout (key event)
 *   pricing_click         / InitiateCheckout   a Join / Buy button on a price (data-plan on the link)
 *   book_click            / Schedule           any other Mindbody link (timetable, book, login, creche)
 *   phone_click           / Contact
 *   email_click           / Contact
 *   directions_click      / FindLocation
 *   social_click          (network = instagram / facebook / tiktok)
 *   classpass_click
 * Form events are sent by the forms themselves, only after a successful submit:
 *   generate_lead         / Lead               (key event)
 * Every event carries studio, page_path, landing_page, traffic_source and any utm_* / click_id.
 */
const GA_OK = /^G-[A-Z0-9]{4,20}$/.test(GA4_ID);
const PIXEL_OK = /^\d{6,20}$/.test(META_PIXEL_ID);

const SOCIAL_NETWORKS: [RegExp, string][] = [
  [/instagram\.com/i, "instagram"],
  [/facebook\.com|fb\.com/i, "facebook"],
  [/tiktok\.com/i, "tiktok"],
];

const text = (a: HTMLAnchorElement) => (a.getAttribute("aria-label") || a.textContent || "").replace(/\s+/g, " ").trim().slice(0, 80);

/** Nearest data-track-location on the link or a parent, e.g. "studio hero", "header". */
const where = (a: Element) => a.closest("[data-track-location]")?.getAttribute("data-track-location") ?? undefined;
const studioAttr = (a: Element) => (a.closest("[data-studio]")?.getAttribute("data-studio") as ReturnType<typeof studioFromPage>) ?? undefined;

function onClick(e: MouseEvent) {
  const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
  if (!a) return;
  const href = a.href;
  const base = { button: text(a), location: where(a), link_url: href.startsWith("mailto:") ? undefined : href };
  const studio = studioAttr(a) ?? studioFromUrl(href) ?? studioFromPage();

  if (a.dataset.plan) {
    const plan = { studio, plan_name: a.dataset.plan, plan_price: a.dataset.price, plan_term: a.dataset.term, plan_group: a.dataset.group };
    if (a.dataset.group === "intro") void introCheckoutEvent(href, base.location ?? "pricing", base.button);
    else void track("pricing_click", { ...base, ...plan }, { event: "InitiateCheckout" });
    return;
  }
  if (href.startsWith("tel:")) return void track("phone_click", { ...base, studio, link_url: undefined }, { event: "Contact" });
  if (href.startsWith("mailto:")) return void track("email_click", { ...base, studio }, { event: "Contact" });
  if (/google\.[a-z.]+\/maps|maps\.google\.|maps\.app\.goo\.gl/i.test(href))
    return void track("directions_click", { ...base, studio }, { event: "FindLocation" });
  if (/classpass\.com/i.test(href)) return void track("classpass_click", { ...base, studio });
  const network = SOCIAL_NETWORKS.find(([re]) => re.test(href))?.[1];
  if (network && Object.values(SOCIAL_LINKS).some((u) => href.startsWith(u.replace(/\/$/, ""))))
    return void track("social_click", { ...base, network, studio });
  if (/mindbodyonline\.com|mindbody\.io/i.test(href)) {
    if (STUDIO_LIST.some((s) => s.mindbody.introOfferUrl === href)) return void introCheckoutEvent(href, base.location ?? `link:${window.location.pathname}`, base.button);
    return void track("book_click", { ...base, studio }, { event: "Schedule" });
  }
}

export function Analytics() {
  const pathname = usePathname();
  const [live, setLive] = useState(!IS_PREVIEW);
  const first = useRef(true);

  useEffect(() => {
    setLive(tagsLive());
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  // Attribution for this page; Meta PageView on client-side navigation (the init script sends the first).
  useEffect(() => {
    const a = refreshAttribution();
    if (IS_PREVIEW) {
      (window.__reformdEvents ??= []).push({ event: "page_view", params: { page_path: pathname, ...a }, meta: "PageView" });
      console.info("[tracking] page_view", pathname, a);
    }
    if (first.current) {
      first.current = false;
      return;
    }
    if (window.fbq) window.fbq("track", "PageView");
  }, [pathname]);

  if (!live) return null;
  const debug = IS_PREVIEW ? ",{debug_mode:true}" : "";
  return (
    <>
      {GA_OK && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA4_ID}'${debug});`}
          </Script>
        </>
      )}
      {PIXEL_OK && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`}
        </Script>
      )}
    </>
  );
}
