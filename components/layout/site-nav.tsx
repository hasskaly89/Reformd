"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { NAV_LINKS, PHONE, PHONE_HREF, SOCIAL_LINKS, STUDIO_LIST, type NavLink } from "@/lib/constants";
import { timetableHref, useRememberedStudio } from "@/lib/studio-pref";

function NavAnchor({
  href,
  external,
  className,
  children,
}: {
  href: string;
  external?: boolean;
  className: string;
  children: React.ReactNode;
}) {
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

/** Hover + keyboard (focus-within) dropdown, no JS state. */
function Dropdown({
  label,
  items,
  align = "center",
  trigger,
}: {
  label: string;
  items: NonNullable<NavLink["children"]>;
  align?: "center" | "right";
  trigger?: string;
}) {
  return (
    <div className="group relative">
      <button
        type="button"
        aria-haspopup="true"
        className={
          trigger ??
          "flex items-center gap-1 py-2 text-sm text-charcoal/80 transition-colors hover:text-brown"
        }
      >
        {label}
        {!trigger && (
          <svg aria-hidden width="10" height="10" viewBox="0 0 10 10">
            <path d="M2 4l3 3 3-3" stroke="currentColor" strokeWidth="1.5" fill="none" />
          </svg>
        )}
      </button>
      <div
        className={`invisible absolute top-full z-50 pt-2 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 ${
          align === "right" ? "right-0" : "left-1/2 -translate-x-1/2"
        }`}
      >
        <div className="min-w-[170px] rounded-md border border-cement/40 bg-cream py-2 shadow-lg">
          {items.map((item) => (
            <NavAnchor
              key={item.href}
              href={item.href}
              external={item.external}
              className="block px-4 py-2 text-sm text-charcoal/80 hover:bg-cement/15 hover:text-brown"
            >
              {item.label}
            </NavAnchor>
          ))}
        </div>
      </div>
    </div>
  );
}

const PRIMARY_BTN =
  "btn btn-sm btn-primary";

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [showBar, setShowBar] = useState(false);
  const pathname = usePathname();
  // On a studio page, the sticky bar points at that studio's timetable and its on-page offer form
  const studioSlug = STUDIO_LIST.find((s) => pathname?.startsWith(`/studios/${s.slug}`))?.slug;
  // The visitor's studio (landed on or chosen): Book now and Timetable go straight to its timetable.
  const remembered = useRememberedStudio();
  const bookHref = timetableHref(studioSlug ?? remembered);
  const resolve = (href: string) => (href === "/schedule" ? bookHref : href);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => setOpen(false), [pathname]);

  // Menu open: lock scroll, focus first link, close on Escape. On close, return focus to the toggle.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      wasOpen.current = true;
      menuRef.current?.querySelector<HTMLElement>("a,button")?.focus();
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
      document.addEventListener("keydown", onKey);
      return () => {
        document.removeEventListener("keydown", onKey);
        document.body.style.overflow = "";
      };
    }
    if (wasOpen.current) toggleRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Mobile booking bar appears once the hero has scrolled away, and steps aside
  // while an on-page offer form (#claim, on studio pages) is on screen.
  useEffect(() => {
    let formVisible = false;
    const update = () => setShowBar(window.scrollY > 560 && !formVisible);
    const form = document.getElementById("claim");
    const io = form
      ? new IntersectionObserver(([entry]) => {
          formVisible = entry.isIntersecting;
          update();
        })
      : null;
    if (form && io) io.observe(form);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      io?.disconnect();
    };
  }, [pathname]);
  const hideBar = pathname.startsWith("/schedule") || pathname.startsWith("/pricing");

  return (
    <>
      <header data-track-location="header" className="sticky top-0 z-40 border-b border-cement/40 bg-cream/95 backdrop-blur">
        <nav className="container-tight flex h-16 items-center justify-between gap-3 md:h-20 md:gap-6">
          <Link href="/" className="shrink-0 py-3" aria-label="Reformd Pilates home">
            <Image
              src="/images/logo-brown.svg"
              alt="Reformd Pilates"
              width={140}
              height={26}
              priority
              className="h-4 w-auto min-[360px]:h-5 md:h-6"
            />
          </Link>

          <div className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) =>
              link.children ? (
                <Dropdown key={link.label} label={link.label} items={link.children} />
              ) : (
                <NavAnchor
                  key={link.label}
                  href={resolve(link.href!)}
                  external={link.external}
                  className="py-2 text-sm text-charcoal/80 transition-colors hover:text-brown"
                >
                  {link.label}
                </NavAnchor>
              ),
            )}
          </div>

          <div className="hidden lg:block">
            <Link href={bookHref} prefetch={false} className={PRIMARY_BTN}>
              Book now
            </Link>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
          <Link
            href={bookHref}
            prefetch={false}
            className="btn btn-sm btn-primary px-4"
          >
            Book
          </Link>
          <button
            ref={toggleRef}
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
            className="-mr-2 flex h-11 w-11 flex-col items-center justify-center gap-1.5"
          >
            <span className={`block h-0.5 w-6 bg-charcoal transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-6 bg-charcoal transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-6 bg-charcoal transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
          </div>
        </nav>
      </header>

      {open && (
        <div
          id="mobile-menu"
          data-track-location="mobile menu"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="menu-in fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-cream lg:hidden"
        >
          <div className="container-tight flex min-h-full flex-col pb-8 pt-6">
            <Link href={bookHref} prefetch={false} className="btn btn-primary w-full text-base">
              {remembered || studioSlug
                ? `Book a class at ${STUDIO_LIST.find((x) => x.slug === (studioSlug ?? remembered))?.shortName}`
                : "Book a class"}
            </Link>

            {/* Studios: picked once here, then remembered */}
            <div className="mt-4 grid grid-cols-2 gap-2">
              {STUDIO_LIST.map((s) => (
                <Link
                  key={s.slug}
                  href={`/studios/${s.slug}`}
                  className="rounded-2xl border border-brown/15 bg-white/60 p-4"
                >
                  <span className="block font-display text-xl font-semibold uppercase text-brown">{s.shortName}</span>
                  <span className="mt-1 block text-xs text-charcoal/70">{s.region.split(", ")[1]} · studio info</span>
                </Link>
              ))}
            </div>

            {/* Same pages as the desktop menu; About, creche, contact and login live in the footer */}
            <ul className="mt-6 border-t border-brown/15">
              {NAV_LINKS.filter((l) => l.href).map((l) => (
                <li key={l.label} className="border-b border-brown/15">
                  <Link
                    href={resolve(l.href!)}
                    prefetch={l.href === "/schedule" ? false : undefined}
                    className="flex items-center justify-between py-4 font-display text-2xl font-semibold uppercase text-brown"
                  >
                    {l.label} <span aria-hidden className="font-sans text-xl text-brown/75">→</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-8">
              <a
                href="/#intro-offer"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-2xl bg-brown px-5 py-4 text-cream"
              >
                <span>
                  <span className="block text-xs uppercase tracking-[0.16em] text-cream/70">New here?</span>
                  <span className="mt-1 block font-display text-xl font-semibold uppercase">4 classes for $49</span>
                </span>
                <span aria-hidden className="text-2xl">→</span>
              </a>
              <div className="mt-5 flex items-center justify-between text-sm text-brown">
                <a href={PHONE_HREF} className="py-3 tabular">{PHONE}</a>
                <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="py-3">Instagram</a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Persistent mobile booking action once the hero is out of view */}
      {!open && !hideBar && (
        <div
          data-track-location="mobile booking bar"
          className={`fixed inset-x-0 bottom-0 z-30 border-t border-brown/15 bg-cream/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur transition-transform duration-200 lg:hidden ${
            showBar ? "translate-y-0" : "translate-y-full"
          }`}
          aria-hidden={!showBar}
        >
          <div className="mx-auto flex max-w-md gap-2">
            <Link
              href={bookHref}
              prefetch={false}
              tabIndex={showBar ? 0 : -1}
              className="btn btn-sm btn-outline flex-1 px-4"
            >
              Book a class
            </Link>
            <a
              href={studioSlug ? "#claim" : "/#intro-offer"}
              tabIndex={showBar ? 0 : -1}
              className="btn btn-sm btn-primary flex-1 px-4"
            >
              4 classes for $49
            </a>
          </div>
        </div>
      )}
    </>
  );
}
