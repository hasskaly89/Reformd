"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { introPath } from "@/lib/intro-landings";
import type { Studio } from "@/lib/constants";

export function IntroPreviewBanner() {
  return (
    <p className="bg-brown px-5 py-2.5 text-center text-xs leading-relaxed text-cream">
      Preview only. This page is not live. The form does not send details, create a lead, or fire a Meta Lead.
    </p>
  );
}

export function IntroHeader({ studio }: { studio: Studio }) {
  return (
    <header className="border-b border-brown/10 bg-cream">
      <div className="container-tight flex h-14 items-center justify-between gap-4">
        <Link href={introPath(studio.slug)} aria-label={`Reformd Pilates ${studio.shortName} intro offer`} className="inline-flex min-h-[44px] items-center">
          <Image src="/images/logo-brown.svg" alt="Reformd" width={132} height={14} className="h-3.5 w-auto" priority />
        </Link>
        <p className="eyebrow">{studio.shortName}</p>
      </div>
    </header>
  );
}

export function IntroFooter({ studio }: { studio: Studio }) {
  return (
    <footer className="bg-brown text-sm text-cream/75">
      <div className="container-tight flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <Image src="/images/logo-cement.svg" alt="Reformd" width={120} height={12} className="h-3 w-auto" />
        <p>
          {studio.address}, {studio.suburb} {studio.state} {studio.postcode}
        </p>
        <Link href="/privacy" className="inline-flex min-h-[44px] items-center text-cream underline underline-offset-4">
          Privacy policy
        </Link>
      </div>
    </footer>
  );
}

export function IntroBuyLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a href={href} className={`btn btn-primary ${className}`}>
      {children}
    </a>
  );
}

export function IntroStickyBuy({ href }: { href: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 280);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-brown/10 bg-cream/95 p-3 backdrop-blur lg:hidden">
      <IntroBuyLink href={href} className="w-full">
        Buy 4 classes for $49
      </IntroBuyLink>
    </div>
  );
}
