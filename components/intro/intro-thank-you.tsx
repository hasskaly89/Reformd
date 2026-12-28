import Link from "next/link";

import {
  IntroBuyLink,
  IntroFooter,
  IntroHeader,
  IntroPreviewBanner,
  IntroStickyBuy,
} from "@/components/intro/intro-shell";
import { ImageSlot } from "@/components/ui/image-slot";
import type { Studio } from "@/lib/constants";
import { introHeroImage, introPath } from "@/lib/intro-landings";

export function IntroThankYou({ studio }: { studio: Studio }) {
  const checkout = studio.mindbody.introOfferUrl;
  const photo = introHeroImage(studio);

  return (
    <div className="bg-cream pb-24 lg:pb-0">
      <IntroPreviewBanner />
      <IntroHeader studio={studio} />

      <section className="bg-gradient-to-b from-cream to-cement-100/60">
        <div className="container-tight grid gap-8 pb-12 pt-8 lg:grid-cols-2 lg:items-center lg:gap-12 lg:pb-16 lg:pt-12">
          <div>
            <p className="eyebrow">{studio.shortName} intro pack</p>
            <h1 className="mt-4 max-w-3xl text-[2.25rem] min-[375px]:text-[2.5rem] sm:text-5xl">
              Thank you. Let&apos;s do this.
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-charcoal/80">
              This pack is designed to help you experience Reformd Pilates in {studio.shortName}, build confidence on the
              reformer, and feel amazing from your very first class.
            </p>
            <p className="mt-3 max-w-2xl text-base text-charcoal/75">
              The next step is to buy your 4 sessions for $49. Opening this page does not count as a lead or a purchase.
            </p>
            <IntroBuyLink href={checkout} className="mt-6 w-full sm:w-auto">
              Start with 4 for $49 today
            </IntroBuyLink>
            <p className="mt-3 text-sm text-charcoal/70">New clients only · No lock-in · Pay securely on Mindbody</p>
          </div>
          <ImageSlot
            src={photo.src}
            alt={photo.alt}
            aspect="aspect-[4/5] max-lg:hidden"
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="hidden rounded-sm lg:block"
          />
        </div>
      </section>

      <section className="border-t border-brown/10 bg-cream">
        <div className="container-tight section">
          <p className="eyebrow">What happens next</p>
          <h2 className="mt-4 text-3xl sm:text-4xl">Buy, then book your sessions.</h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-3">
            <li className="border-t border-brown/15 pt-4">
              <p className="font-display text-sm text-brown/70 tabular">01</p>
              <h3 className="mt-2 text-lg">Buy the intro pack</h3>
              <p className="mt-1.5 text-sm text-charcoal/75">
                Checkout opens Intro Offer | 4 for $49 at Reformd {studio.shortName}.
              </p>
            </li>
            <li className="border-t border-brown/15 pt-4">
              <p className="font-display text-sm text-brown/70 tabular">02</p>
              <h3 className="mt-2 text-lg">Book your sessions</h3>
              <p className="mt-1.5 text-sm text-charcoal/75">
                Once purchased, you can book your classes and secure your preferred times.
              </p>
            </li>
            <li className="border-t border-brown/15 pt-4">
              <p className="font-display text-sm text-brown/70 tabular">03</p>
              <h3 className="mt-2 text-lg">Come in</h3>
              <p className="mt-1.5 text-sm text-charcoal/75">
                {studio.address}, {studio.suburb}. Arrive 10 minutes early on your first visit. Grip socks are required.
              </p>
            </li>
          </ol>
          <IntroBuyLink href={checkout} className="mt-8">
            Buy 4 classes for $49
          </IntroBuyLink>
          <p className="mt-6 text-sm">
            <Link href={introPath(studio.slug)} className="font-medium text-brown underline underline-offset-4">
              Back to the {studio.shortName} intro page
            </Link>
          </p>
        </div>
      </section>

      <IntroFooter studio={studio} />
      <IntroStickyBuy href={checkout} />
    </div>
  );
}
