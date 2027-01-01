"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import {
  introCheckoutEvent,
  trackGa,
} from "@/components/layout/google-analytics";
import { trackMeta } from "@/components/layout/meta-pixel";
import { readAttribution, rememberAttribution } from "@/lib/attribution";
import { STUDIO_LIST, STUDIOS, type StudioSlug } from "@/lib/constants";

const STORAGE_KEY = "reformd-intro-popup";
const SUPPRESS_DAYS = 7;
const DELAY_MS = 30_000;
const SCROLL_TRIGGER = 0.7;
/** Pages where people are already buying (or already see an inline offer form): never interrupt them */
const EXCLUDED = ["/pricing", "/schedule", "/privacy", "/api", "/studios"];
/**
 * Studio landing pages that use the pop-up as their offer form (Cecil Hills
 * preview). There: 20 seconds only (no scroll or exit intent), the studio is
 * fixed, and no other studio is offered.
 */
const STUDIO_POPUP_PAGES: Record<
  string,
  { studio: StudioSlug; delayMs: number }
> = {
  "/studios/cecil-hills": { studio: "cecil-hills", delayMs: 20_000 },
  "/studios/kings-park": { studio: "kings-park", delayMs: 20_000 },
};
const OPEN_EVENT = "reformd:offer-open";

/** Open the offer pop-up on demand (a tapped button), even if it was closed in the last 7 days. */
export function openOfferPopup(trigger: string, studio?: StudioSlug) {
  window.dispatchEvent(
    new CustomEvent(OPEN_EVENT, { detail: { trigger, studio } }),
  );
}

const store = {
  suppressed(): boolean {
    try {
      const t = Number(localStorage.getItem(STORAGE_KEY));
      return !!t && Date.now() - t < SUPPRESS_DAYS * 86_400_000;
    } catch {
      return false;
    }
  },
  suppress() {
    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {}
  },
};

type Status = "idle" | "sending" | "redirecting" | "done" | "fallback";

export function IntroPopup() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [studio, setStudio] = useState<StudioSlug | "">("");
  // Opened by a tap on a $49 button: they're buying, so after their details go straight to checkout.
  // Opened by the timer, scroll or exit intent: text them the link instead.
  const [buying, setBuying] = useState(false);
  const firstField = useRef<HTMLInputElement>(null);
  // The timer, scroll and exit triggers can all fire; open (and count) the automatic pop-up once per page view.
  const autoShown = useRef(false);
  const studioPage = STUDIO_POPUP_PAGES[pathname.replace(/\/$/, "")];
  const excluded = !studioPage && EXCLUDED.some((p) => pathname.startsWith(p));
  const studios = studioPage ? [STUDIOS[studioPage.studio]] : STUDIO_LIST;

  // Preselect the studio when the visitor is on that studio's page
  // Keep the ad tags (utm_*, fbclid, gclid) of the visit, so the lead can say where the person came from.
  useEffect(() => {
    rememberAttribution();
  }, [pathname]);

  useEffect(() => {
    const match = STUDIO_LIST.find((s) => pathname.includes(s.slug));
    if (match) setStudio(match.slug);
  }, [pathname]);

  const show = useCallback(() => {
    if (autoShown.current || excluded || store.suppressed()) return;
    // Never interrupt someone typing
    if (document.activeElement?.matches("input, textarea, select")) return;
    autoShown.current = true;
    setBuying(false);
    setOpen(true);
    void trackGa("offer_popup_open", { trigger: "auto", page_path: pathname });
  }, [excluded, pathname]);

  // On demand (a tapped button): always opens
  useEffect(() => {
    const onOpen = (e: Event) => {
      const picked = (e as CustomEvent).detail?.studio as
        | StudioSlug
        | undefined;
      if (picked) setStudio(picked);
      setStatus("idle");
      setBuying(true);
      setOpen(true);
      void trackGa("offer_popup_open", {
        trigger: (e as CustomEvent).detail?.trigger ?? "button",
        page_path: pathname,
      });
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    // Every $49 link on the site (pricing, schedule, contact, "#claim" on studio pages) opens this
    // form first. Runs before the GA click listener, so a link that opens the form isn't counted as
    // a checkout; the form counts it when it sends them on. Without JavaScript, links still work.
    const onLinkClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      )
        return;
      const a = (e.target as Element | null)?.closest?.(
        "a[href]",
      ) as HTMLAnchorElement | null;
      if (!a || a.closest('[role="dialog"]')) return;
      const linked = STUDIO_LIST.find(
        (s) => s.mindbody.introOfferUrl === a.href,
      )?.slug;
      const claim = a.getAttribute("href") === "#claim";
      if (!linked && !claim) return;
      e.preventDefault();
      e.stopPropagation();
      openOfferPopup(
        claim ? "claim link" : `link:${window.location.pathname}`,
        linked,
      );
    };
    window.addEventListener("click", onLinkClick, true);
    return () => {
      window.removeEventListener(OPEN_EVENT, onOpen);
      window.removeEventListener("click", onLinkClick, true);
    };
  }, [pathname]);

  // Triggers: 30s on page, 70% scroll, or desktop exit intent, whichever first.
  // Studio landing pages: their own timer only.
  useEffect(() => {
    if (excluded || store.suppressed()) return;
    const timer = window.setTimeout(show, studioPage?.delayMs ?? DELAY_MS);
    if (studioPage) return () => window.clearTimeout(timer);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max > SCROLL_TRIGGER) show();
    };
    const onLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !e.relatedTarget) show();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseout", onLeave);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseout", onLeave);
    };
  }, [excluded, show, studioPage]);

  const close = useCallback(() => {
    setOpen(false);
    store.suppress();
  }, []);

  // Esc to close, focus the first field, lock page scroll while open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => firstField.current?.focus(), 50);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      window.clearTimeout(t);
    };
  }, [open, close]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = new FormData(e.currentTarget);
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.get("fullName"),
          phone: form.get("phone"),
          email: form.get("email"),
          requireEmail: true,
          studio: form.get("studio"),
          consent: form.get("consent") === "on",
          company: form.get("company"),
          page: pathname,
          cameFrom: readAttribution(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (buying && res.status !== 422) {
        if (res.ok) {
          store.suppress();
          trackMeta("Lead", {
            content_name: "Website intro offer pop-up",
            content_category: form.get("studio"),
          });
          void trackGa("generate_lead", {
            flow: buying ? "checkout" : "text link",
            form: "pop-up",
            studio: form.get("studio"),
            page_path: pathname,
          });
        }
        // Lead saved or not, a buyer goes to checkout.
        await goToCheckout(form.get("studio"));
        return;
      }
      if (res.ok) {
        setStatus("done");
        store.suppress();
        trackMeta("Lead", {
          content_name: "Website intro offer pop-up",
          content_category: form.get("studio"),
        });
        void trackGa("generate_lead", {
          flow: buying ? "checkout" : "text link",
          form: "pop-up",
          studio: form.get("studio"),
          page_path: pathname,
        });
      } else if (data.fallback) {
        setStatus("fallback");
      } else {
        setStatus("idle");
        setError(data.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      if (buying) return void (await goToCheckout(form.get("studio")));
      setStatus("fallback");
    }
  }

  async function goToCheckout(slug: FormDataEntryValue | null) {
    const s = STUDIO_LIST.find((x) => x.slug === slug);
    if (!s) return setStatus("fallback");
    setStatus("redirecting");
    // Waits for GA (max 800 ms) so the event isn't lost to the redirect.
    await introCheckoutEvent(s.mindbody.introOfferUrl, `pop-up:${pathname}`);
    window.location.href = s.mindbody.introOfferUrl;
  }

  if (!open) return null;
  const chosen = studio ? STUDIOS[studio] : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-charcoal/50 sm:items-center sm:p-6"
      onClick={close}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="intro-popup-title"
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-cream px-6 pb-8 pt-7 shadow-2xl sm:max-w-md sm:rounded-2xl sm:px-8"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full text-2xl leading-none text-brown/75 hover:bg-cement-100"
        >
          ×
        </button>

        {status === "done" || status === "fallback" ? (
          <div className="pr-8">
            <p className="eyebrow">
              {status === "done" ? "You're in" : "Almost there"}
            </p>
            <h2 id="intro-popup-title" className="mt-3 text-3xl">
              {status === "done" ? "Check your phone." : "Claim it here."}
            </h2>
            <p className="mt-3 text-base text-charcoal/80">
              {status === "done"
                ? "We've texted you the link. Or grab your 4 classes for $49 right now:"
                : "We couldn't send the text just now, but you can claim your 4 classes for $49 directly:"}
            </p>
            <div className="mt-6 grid gap-3">
              {(chosen ? [chosen] : studios).map((s) => (
                <a
                  key={s.slug}
                  href={s.mindbody.introOfferUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="btn btn-primary"
                >
                  Claim at {s.shortName} <span aria-hidden>→</span>
                </a>
              ))}
            </div>
          </div>
        ) : (
          <>
            <p className="eyebrow">
              New to Reformd?
              {chosen && (buying || studioPage) ? ` · ${chosen.shortName}` : ""}
            </p>
            <h2
              id="intro-popup-title"
              className="mt-3 pr-8 text-3xl sm:text-4xl"
            >
              4 classes for $49.
            </h2>
            <p className="mt-3 text-base text-charcoal/80">
              {buying
                ? "Pop in your details, then pick your first class and pay securely on Mindbody. New clients only, valid 14 days from first use."
                : "Pop in your details and we\u2019ll text you the link. New clients only, valid 14 days from first use."}
            </p>

            <form onSubmit={onSubmit} className="mt-6 grid gap-4" noValidate>
              <label className="grid gap-1.5 text-sm font-medium text-brown">
                Full name
                <input
                  ref={firstField}
                  name="fullName"
                  required
                  autoComplete="name"
                  className="h-12 rounded-lg border border-brown/25 bg-white px-4 text-base font-normal text-charcoal outline-none focus:border-brown focus:ring-2 focus:ring-brown/20"
                />
              </label>
              <label className="grid gap-1.5 text-sm font-medium text-brown">
                Mobile
                <input
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  required
                  autoComplete="tel"
                  placeholder="0412 345 678"
                  className="h-12 rounded-lg border border-brown/25 bg-white px-4 text-base font-normal text-charcoal outline-none focus:border-brown focus:ring-2 focus:ring-brown/20"
                />
              </label>
              <label className="grid gap-1.5 text-sm font-medium text-brown">
                Email
                <input
                  name="email"
                  type="email"
                  inputMode="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="h-12 rounded-lg border border-brown/25 bg-white px-4 text-base font-normal text-charcoal outline-none focus:border-brown focus:ring-2 focus:ring-brown/20"
                />
              </label>
              {studioPage ? (
                <input type="hidden" name="studio" value={studioPage.studio} />
              ) : (
                <label className="grid gap-1.5 text-sm font-medium text-brown">
                  Studio
                  <select
                    name="studio"
                    required
                    value={studio}
                    onChange={(e) => setStudio(e.target.value as StudioSlug)}
                    className="h-12 rounded-lg border border-brown/25 bg-white px-4 text-base font-normal text-charcoal outline-none focus:border-brown focus:ring-2 focus:ring-brown/20"
                  >
                    <option value="" disabled>
                      Choose your studio
                    </option>
                    {STUDIO_LIST.map((s) => (
                      <option key={s.slug} value={s.slug}>
                        {s.shortName}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              {/* Honeypot: hidden from people, filled by bots */}
              <input
                name="company"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden
                className="hidden"
              />

              <label className="flex items-start gap-3 text-xs leading-relaxed text-charcoal/75">
                <input
                  name="consent"
                  type="checkbox"
                  required
                  className="mt-0.5 h-5 w-5 shrink-0 accent-brown"
                />
                <span>
                  I agree to receive SMS and email from Reformd Pilates about
                  this offer. Unsubscribe or reply STOP any time. See our{" "}
                  <Link
                    href="/privacy"
                    className="underline underline-offset-2"
                    onClick={close}
                  >
                    privacy policy
                  </Link>
                  .
                </span>
              </label>

              {error && (
                <p role="alert" className="text-sm text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending" || status === "redirecting"}
                className="btn btn-primary"
              >
                {status === "redirecting"
                  ? "Taking you to checkout…"
                  : status === "sending"
                    ? "Sending…"
                    : buying
                      ? "Claim my 4 classes →"
                      : "Text me the offer"}
              </button>
              {!buying && (
                <p className="text-center text-sm text-charcoal/70">
                  Ready now? Claim at{" "}
                  {studios.map((s, i) => (
                    <span key={s.slug}>
                      {i > 0 && " or "}
                      <a
                        href={s.mindbody.introOfferUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={close}
                        className="font-medium text-brown underline underline-offset-2"
                      >
                        {s.shortName}
                      </a>
                    </span>
                  ))}
                </p>
              )}
              <button
                type="button"
                onClick={close}
                className="py-2 text-sm text-brown/75 underline-offset-4 hover:underline"
              >
                No thanks
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
