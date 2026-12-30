import Image from "next/image";

import { IntroV3Scroll } from "@/components/intro/intro-v3-scroll";
import { IntroV3Sticky } from "@/components/intro/intro-v3-sticky";
import { IntroV4Closing } from "@/components/intro/intro-v4-closing";
import { IntroV4Lead } from "@/components/intro/intro-v4-lead";
import { IntroV4Reviews } from "@/components/intro/intro-v4-reviews";
import type { StudioSlug } from "@/lib/constants";
import { INTRO_V4_LUXURY_POINTS, introV4 } from "@/lib/intro-v4";

function Check({ light = false }: { light?: boolean }) {
  return (
    <span
      aria-hidden
      className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[11px] ${
        light ? "border-white/80 text-white" : "border-[#503F35] text-[#503F35]"
      }`}
    >
      ✓
    </span>
  );
}

/**
 * Point Dot intro layout, rebuilt on this site.
 * Same section order, headings and reference photos as chintro / kpintro,
 * with the preview form on the first screen.
 */
export function IntroV4({ slug }: { slug: StudioSlug }) {
  const page = introV4(slug);
  const { studio } = page;

  return (
    <div className="bg-[#F5F0E8] pb-24 text-[#503F35] lg:pb-0">
      <p className="bg-[#503F35] px-4 py-1.5 text-center text-xs text-white">Preview</p>

      <section className="px-3 py-4 sm:px-8 lg:px-12 lg:py-8">
        <div className="mx-auto grid max-w-6xl gap-3 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch lg:gap-4">
          <div className="rounded-[1.5rem] bg-[#503F35] px-5 py-6 text-center text-white sm:px-10 sm:py-10 lg:text-left">
            <Image
              src="/images/logo-cement.svg"
              alt="Reformd"
              width={168}
              height={18}
              className="mx-auto h-4 w-auto lg:mx-0 lg:h-5"
              priority
            />
            <h1 className="mt-5 text-[1.55rem] leading-[1.05] text-white sm:text-4xl lg:text-[2.45rem]">
              Experience Reformd in {studio.shortName} with{" "}
              <span className="text-[#BFB8A8]">4 sessions for $49</span>
            </h1>
            <div className="mx-auto mt-5 max-w-md lg:mx-0 lg:max-w-none">
              <IntroV4Lead studio={slug} />
            </div>
          </div>
          <div className="relative aspect-[5/4] overflow-hidden rounded-[1.5rem] lg:aspect-auto lg:min-h-full">
            <Image
              src={page.hero.src}
              alt={page.hero.alt}
              fill
              priority
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover object-[center_35%]"
            />
          </div>
        </div>
      </section>

      <section className="px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="relative order-2 mx-auto aspect-square w-full max-w-md lg:order-1 lg:max-w-none">
            <Image
              src={page.luxury.src}
              alt={page.luxury.alt}
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-contain"
            />
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl text-[#503F35] sm:text-4xl lg:text-5xl">Luxury Pilates Without the Luxury Price</h2>
            <p className="mt-4 text-base leading-relaxed text-[#503F35]/85">
              Premium reformer equipment, a beautifully designed studio, and instructors who coach with care.
            </p>
            <ul className="mt-6 grid gap-3">
              {INTRO_V4_LUXURY_POINTS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-[#503F35]">
                  <Check />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-5 py-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-[1.75rem] border border-[#503F35] px-6 py-10 text-center sm:px-12 sm:py-14 lg:rounded-[1000px] lg:px-24 lg:py-16">
            <h2 className="text-3xl text-[#503F35] sm:text-4xl lg:text-5xl">One Studio. Every Level Supported.</h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#503F35]/85">
              First class or returning, instructors guide you with clear progressions so you feel supported.
            </p>
          </div>
          <div className="relative mx-auto mt-6 aspect-[4/5] max-w-xl overflow-hidden rounded-[1.5rem] sm:aspect-[5/4] lg:max-w-3xl">
            <Image
              src={page.levels.src}
              alt={page.levels.alt}
              fill
              sizes="(min-width: 1024px) 48rem, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="px-5 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-6xl gap-3 lg:grid-cols-2 lg:gap-4">
          <div className="relative min-h-[460px] overflow-hidden rounded-[1.5rem] lg:min-h-[560px]">
            <Image
              src={page.included.src}
              alt={page.included.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[center_72%]"
            />
            <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/55 via-black/20 to-transparent p-6 pb-20 sm:p-8">
              <h2 className="text-3xl text-white sm:text-4xl">What’s included in the $49 intro pack</h2>
              <p className="mt-3 text-base text-white">4 professionally instructed reformer Pilates sessions</p>
            </div>
          </div>
          <div className="rounded-[1.5rem] bg-[#503F35] px-6 py-8 text-white sm:px-10 sm:py-12">
            <p className="text-base leading-relaxed text-white/90">
              Four instructed sessions, so you can feel the studio and the coaching before you decide what’s next.
            </p>
            <p className="mt-5 text-sm font-medium text-white">Your Intro Pack includes:</p>
            <ul className="mt-4 grid gap-3">
              {page.includes.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-white">
                  <Check light />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <IntroV3Scroll className="w-full bg-[#BFB8A8] text-[#503F35] hover:bg-white" />
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-10 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-3xl text-[#503F35] sm:text-4xl lg:text-5xl">Trusted for quality, care and support</h2>
              <p className="mt-4 text-base leading-relaxed text-[#503F35]/85">
                New members describe the studio as welcoming, professional, and carefully run.
              </p>
            </div>
            <div className="relative aspect-square overflow-hidden rounded-[1.5rem]">
              <Image
                src={page.trusted.src}
                alt={page.trusted.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          </div>
          <div className="mt-10 border-t border-[#503F35]/30 pt-8">
            <IntroV4Reviews reviews={page.reviews} />
          </div>
        </div>
      </section>

      <section className="px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl rounded-[1.5rem] bg-[#503F35] px-5 py-8 text-white sm:px-10 sm:py-12">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 className="text-3xl sm:text-4xl">
              <span className="text-[#BFB8A8]">Not intimidating.</span>
              <br />
              <span className="text-white">Designed to help you start.</span>
            </h2>
            <p className="text-base leading-relaxed text-white/90">
              The studio, the equipment and the instructors are set up so your first classes feel comfortable.
            </p>
          </div>
          <div className="mt-8">
            <IntroV4Closing photos={page.closing} />
          </div>
          <div className="mx-auto mt-8 max-w-md">
            <IntroV3Scroll className="w-full bg-[#BFB8A8] text-[#503F35] hover:bg-white" />
          </div>
        </div>
      </section>

      <footer className="mt-8 bg-[#503F35] px-5 py-10">
        <Image
          src="/images/logo-cement.svg"
          alt="Reformd"
          width={640}
          height={64}
          className="mx-auto h-10 w-auto sm:h-14"
        />
        <p className="mt-6 text-center text-sm text-white/80">
          © 2026 REFORMD · {studio.address}, {studio.suburb}
        </p>
      </footer>

      <IntroV3Sticky />
    </div>
  );
}
