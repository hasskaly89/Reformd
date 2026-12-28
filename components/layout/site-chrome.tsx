"use client";

import { usePathname } from "next/navigation";

import { FeedbackButton } from "@/components/layout/feedback-button";
import { PromoBanner } from "@/components/layout/promo-banner";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { IntroPopup } from "@/components/sections/intro-popup";

/**
 * Site header, footer and offer pop-up. Hidden on the Meta intro landing
 * pages so each of those pages stays about one studio and one next step.
 */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "";
  const intro = pathname === "/intro" || pathname.startsWith("/intro/");

  if (intro) {
    return <main className="flex-1">{children}</main>;
  }

  return (
    <>
      <PromoBanner />
      <SiteNav />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <div aria-hidden className="h-20 bg-brown lg:hidden" />
      <IntroPopup />
      <FeedbackButton />
    </>
  );
}
