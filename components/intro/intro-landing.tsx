import { IntroPreviewForm } from "@/components/intro/intro-preview-form";
import {
  IntroBuyLink,
  IntroFooter,
  IntroHeader,
  IntroPreviewBanner,
  IntroStickyBuy,
} from "@/components/intro/intro-shell";
import { ImageSlot } from "@/components/ui/image-slot";
import { CLASSPASS_RATINGS, type Studio } from "@/lib/constants";
import {
  INTRO_OFFER,
  INTRO_REVIEWS,
  introFirstVisitFacts,
  introHeroImage,
  introIncludes,
  introStudioFacts,
} from "@/lib/intro-landings";

export function IntroLanding({ studio }: { studio: Studio }) {
  const checkout = studio.mindbody.introOfferUrl;
  const photo = introHeroImage(studio);
  const rating = CLASSPASS_RATINGS.find((r) => r.studio === studio.slug);
  const directionsUrl = studio.mapsEmbed.replace("&output=embed", "");

  return (
    <div className="bg-cream pb-24 lg:pb-0">
      <IntroPreviewBanner />
      <IntroHeader studio={studio} />

      <section className="bg-gradient-to-b from-cream to-cement-100/60">
        <div className="container-tight grid gap-8 pb-10 pt-6 lg:grid-cols-2 lg:items-center lg:gap-12 lg:pb-16 lg:pt-10">
          <div>
            <p className="eyebrow">Reformer Pilates · {studio.shortName}</p>
            <h1 className="mt-4 text-[2.25rem] min-[375px]:text-[2.5rem] sm:text-5xl lg:text-[3.25rem]">
              4 sessions for $49
            </h1>
            <p className="mt-4 max-w-md text-lg text-charcoal/80">
              Experience Reformd in {studio.shortName}. Any class at this studio.
            </p>
            <p className="mt-2 max-w-md text-sm text-charcoal/70">
              {INTRO_OFFER.note}. No lock-in.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <IntroBuyLink href={checkout} className="w-full sm:w-auto">
                Buy 4 classes for $49
              </IntroBuyLink>
              <a href="#claim" className="btn btn-outline w-full sm:w-auto">
                Or leave your details
              </a>
            </div>
            <p className="mt-4 text-sm text-charcoal/75">
              {studio.address}, {studio.suburb} {studio.state} {studio.postcode}
              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="ml-2 inline-flex min-h-[44px] items-center font-medium text-brown underline underline-offset-4"
              >
                Directions
              </a>
            </p>
            {rating && (
              <p className="mt-1 text-sm text-charcoal/75">
                {rating.rating} from {rating.count} ratings on ClassPass
              </p>
            )}
          </div>
          <ImageSlot
            src={photo.src}
            alt={photo.alt}
            aspect="aspect-[4/5] max-lg:aspect-[16/10]"
            priority
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="rounded-sm"
          />
        </div>
      </section>

      <section className="border-t border-brown/10 bg-cream">
        <div className="container-tight section">
          <p className="eyebrow">The intro pack</p>
          <h2 className="mt-4 max-w-2xl text-3xl sm:text-4xl">What&apos;s included in the $49 intro pack</h2>
          <p className="mt-4 max-w-2xl text-base text-charcoal/75">
            Your Intro Pack includes four professionally instructed reformer Pilates sessions, giving you a genuine
            experience of the Reformd studio, coaching style, and class environment, without any pressure to commit
            beyond your sessions.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {introIncludes(studio).map((item) => (
              <li key={item} className="flex gap-3 text-base text-charcoal/85">
                <span aria-hidden className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brown" />
                {item}
              </li>
            ))}
          </ul>
          <IntroBuyLink href={checkout} className="mt-8">
            Buy 4 classes for $49
          </IntroBuyLink>
        </div>
      </section>

      <section className="bg-cement-100/70">
        <div className="container-tight section">
          <p className="eyebrow">Your first visit</p>
          <h2 className="mt-4 text-3xl sm:text-4xl">Not intimidating. Designed to help you start.</h2>
          <p className="mt-4 max-w-2xl text-base text-charcoal/75">
            Whether it&apos;s your first reformer class or you&apos;re returning with experience, you&apos;ll be supported
            every step of the way.
          </p>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2">
            {introFirstVisitFacts().map((fact, i) => (
              <li key={fact.title} className="border-t border-brown/15 pt-4">
                <p className="font-display text-sm text-brown/70 tabular">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-lg">{fact.title}</h3>
                <p className="mt-1.5 text-sm text-charcoal/75">{fact.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-cream">
        <div className="container-tight section grid gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">{studio.shortName} studio</p>
            <h2 className="mt-4 text-3xl sm:text-4xl">One studio. Every level supported.</h2>
            <p className="mt-4 text-base text-charcoal/75">{studio.blurb}</p>
            <ul className="mt-6 grid gap-3">
              {introStudioFacts(studio).map((fact) => (
                <li key={fact} className="text-base text-charcoal/85">
                  {fact}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">Class times</p>
            <h2 className="mt-4 text-3xl">When the studio is open</h2>
            <dl className="mt-6 divide-y divide-brown/10">
              {studio.hours.map((row) => (
                <div key={row.day} className="flex items-baseline justify-between gap-4 py-2.5 text-sm">
                  <dt className="font-medium text-brown">{row.day}</dt>
                  <dd className="tabular text-charcoal/80">{row.open}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-cement-100/70">
        <div className="container-tight section">
          <p className="eyebrow">From the current intro page</p>
          <h2 className="mt-4 text-3xl sm:text-4xl">Trusted for quality, care and support</h2>
          <p className="mt-4 max-w-2xl text-base text-charcoal/75">
            People new to Reformd consistently describe the experience as welcoming, professional, and thoughtfully run.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {INTRO_REVIEWS.map((review) => (
              <figure key={review.name} className="rounded-sm bg-cream p-6">
                <blockquote className="text-base leading-relaxed text-charcoal/90">&ldquo;{review.quote}&rdquo;</blockquote>
                <figcaption className="mt-4 text-sm font-medium text-brown">{review.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="container-tight section grid gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="eyebrow">Start with the $49 intro pack</p>
            <h2 className="mt-4 text-3xl sm:text-4xl">Buy now, then book your first class.</h2>
            <p className="mt-4 text-base text-charcoal/75">
              New to Reformd? The Intro Pack is the easiest way to get started. Enjoy four professionally instructed
              reformer Pilates sessions in our {studio.shortName} studio.
            </p>
            <IntroBuyLink href={checkout} className="mt-6">
              Buy 4 classes for $49
            </IntroBuyLink>
            <p className="mt-3 text-sm text-charcoal/70">New clients only · No lock-in</p>
          </div>
          <IntroPreviewForm studio={studio} />
        </div>
      </section>

      <IntroFooter studio={studio} />
      <IntroStickyBuy href={checkout} />
    </div>
  );
}
