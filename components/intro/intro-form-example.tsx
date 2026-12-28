import Image from "next/image";

import { IntroFormExampleLead } from "@/components/intro/intro-form-example-lead";
import { IntroBuyLink, IntroFooter } from "@/components/intro/intro-shell";
import { ImageSlot } from "@/components/ui/image-slot";
import { STUDIOS } from "@/lib/constants";
import {
  INTRO_REVIEWS,
  introFirstVisitFacts,
  introHeroImage,
  introIncludes,
} from "@/lib/intro-landings";

const studio = STUDIOS["cecil-hills"];

/**
 * Cecil Hills form-first example. Separate from the buy-first intro pages
 * so both versions can be compared. Preview only.
 */
export function IntroFormExample() {
  const checkout = studio.mindbody.introOfferUrl;
  const photo = introHeroImage(studio);

  return (
    <div className="bg-[#BFB8A8] text-[#503F35]">
      <p className="bg-[#503F35] px-4 py-1.5 text-center text-xs text-white">Preview</p>

      <section className="px-4 pb-8 pt-4 sm:px-6 lg:px-8 lg:pb-12 lg:pt-8">
        <div className="mx-auto grid max-w-6xl items-stretch gap-4 lg:grid-cols-2 lg:gap-6">
          <div className="rounded-[1.75rem] bg-[#503F35] px-5 py-5 text-white sm:px-8 sm:py-7">
            <Image src="/images/logo-cement.svg" alt="Reformd" width={148} height={15} className="h-4 w-auto" priority />
            <h1 className="mt-4 text-[1.45rem] leading-[1.05] text-white sm:text-3xl lg:text-[2.15rem]">
              Experience Reformd in Cecil Hills with 4 sessions for $49
            </h1>
            <IntroFormExampleLead />
          </div>
          <ImageSlot
            src={photo.src}
            alt={photo.alt}
            aspect="aspect-[4/5] max-lg:aspect-[16/10]"
            priority
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="rounded-[1.75rem]"
          />
        </div>
      </section>

      <section className="bg-white">
        <div className="container-tight section">
          <p className="eyebrow text-[#503F35]/75">The intro pack</p>
          <h2 className="mt-4 max-w-2xl text-3xl text-[#503F35] sm:text-4xl">What&apos;s included in the $49 intro pack</h2>
          <p className="mt-4 max-w-2xl text-base text-[#503F35]/80">
            Your Intro Pack includes four professionally instructed reformer Pilates sessions, giving you a genuine
            experience of the Reformd studio, coaching style, and class environment, without any pressure to commit
            beyond your sessions.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {introIncludes(studio).map((item) => (
              <li key={item} className="flex gap-3 text-base text-[#503F35]">
                <span aria-hidden className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#503F35]" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#BFB8A8]">
        <div className="container-tight section">
          <p className="eyebrow text-[#503F35]/75">Your first visit</p>
          <h2 className="mt-4 text-3xl text-[#503F35] sm:text-4xl">Not intimidating. Designed to help you start.</h2>
          <p className="mt-4 max-w-2xl text-base text-[#503F35]/80">
            Whether it&apos;s your first reformer class or you&apos;re returning with experience, you&apos;ll be supported
            every step of the way.
          </p>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2">
            {introFirstVisitFacts().map((fact, i) => (
              <li key={fact.title} className="border-t border-[#503F35]/20 pt-4">
                <p className="font-display text-sm text-[#503F35]/70 tabular">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-lg text-[#503F35]">{fact.title}</h3>
                <p className="mt-1.5 text-sm text-[#503F35]/80">{fact.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-tight section">
          <p className="eyebrow text-[#503F35]/75">From the current intro page</p>
          <h2 className="mt-4 text-3xl text-[#503F35] sm:text-4xl">Trusted for quality, care and support</h2>
          <p className="mt-4 max-w-2xl text-base text-[#503F35]/80">
            People new to Reformd consistently describe the experience as welcoming, professional, and thoughtfully run.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {INTRO_REVIEWS.map((review) => (
              <figure key={review.name} className="rounded-sm bg-[#BFB8A8]/40 p-6">
                <blockquote className="text-base leading-relaxed text-[#503F35]">&ldquo;{review.quote}&rdquo;</blockquote>
                <figcaption className="mt-4 text-sm font-medium text-[#503F35]">{review.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#BFB8A8]">
        <div className="container-tight section">
          <p className="eyebrow text-[#503F35]/75">Already ready to start?</p>
          <h2 className="mt-4 text-3xl text-[#503F35] sm:text-4xl">Buy 4 classes for $49</h2>
          <p className="mt-3 text-sm text-[#503F35]/80">New clients only · No lock-in</p>
          <IntroBuyLink href={checkout} className="mt-6 bg-[#503F35] text-white hover:bg-[#3E3027]">
            Buy 4 classes for $49
          </IntroBuyLink>
        </div>
      </section>

      <IntroFooter studio={studio} />
    </div>
  );
}
