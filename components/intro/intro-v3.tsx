import Image from "next/image";

import { IntroV3Lead } from "@/components/intro/intro-v3-lead";
import { IntroV3Scroll } from "@/components/intro/intro-v3-scroll";
import { IntroV3Sticky } from "@/components/intro/intro-v3-sticky";
import { INTRO_V2_BENEFITS, introV2, introV2Faqs } from "@/lib/intro-v2";
import type { StudioSlug } from "@/lib/constants";

/**
 * Image-led intro page with the preview lead form on the first screen.
 * Photos, headlines and the short lines match the v2 pages.
 */
export function IntroV3({ slug }: { slug: StudioSlug }) {
  const page = introV2(slug);
  const { studio } = page;
  const faqs = introV2Faqs(studio);

  return (
    <div className="bg-white pb-24 text-[#503F35] lg:pb-0">
      <p className="bg-[#503F35] px-4 py-1.5 text-center text-xs text-white">Preview</p>

      <section className="relative min-h-[100svh] lg:grid lg:min-h-[calc(100svh-2rem)] lg:grid-cols-2">
        <div className="absolute inset-0 lg:relative lg:min-h-full">
          <Image
            src={page.hero.src}
            alt={page.hero.alt}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/45 to-transparent px-4 pb-4 pt-20 lg:static lg:flex lg:flex-col lg:justify-center lg:bg-[#503F35] lg:bg-none lg:px-10 lg:py-10">
          <Image src="/images/logo-cement.svg" alt="Reformd" width={132} height={14} className="h-3.5 w-auto lg:h-4" priority />
          <p className="mt-3 text-xs uppercase tracking-[0.16em] text-white/85 lg:mt-6">{studio.shortName}</p>
          <h1 className="mt-1 text-[2.15rem] leading-[0.95] text-white lg:mt-2 lg:text-5xl">4 classes for $49</h1>
          <p className="mt-2 text-sm text-white lg:text-base">New clients only · No lock-in</p>
          <div className="mt-3 rounded-2xl bg-[#503F35] p-3 lg:mt-6 lg:max-w-md lg:rounded-none lg:bg-transparent lg:p-0">
            <IntroV3Lead studio={slug} />
          </div>
        </div>
      </section>

      {page.rating && (
        <p className="bg-[#BFB8A8] px-5 py-3 text-center text-sm text-[#503F35]">
          {page.rating.rating} from {page.rating.count} ratings on ClassPass
        </p>
      )}

      <section className="px-5 py-8 sm:px-8">
        <h2 className="text-2xl text-[#503F35] sm:text-3xl" style={{ textTransform: "none" }}>
          Luxury Pilates Without the Luxury Price
        </h2>
        <div className="mt-5 grid grid-cols-3 gap-2">
          {page.strip.map((photo) => (
            <div key={photo.src} className="relative aspect-[3/4] overflow-hidden">
              <Image src={photo.src} alt={photo.alt} fill sizes="33vw" className="object-cover" />
            </div>
          ))}
        </div>
        <div className="mt-6">
          <IntroV3Scroll className="bg-[#503F35] text-white hover:bg-[#3E3027]" />
        </div>
      </section>

      <section className="bg-[#BFB8A8] px-5 py-8 sm:px-8">
        <h2 className="text-2xl text-[#503F35] sm:text-3xl" style={{ textTransform: "none" }}>
          One Studio. Every Level Supported.
        </h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {INTRO_V2_BENEFITS.map((item) => (
            <li key={item} className="flex items-center gap-3 text-sm text-[#503F35]">
              <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-[#503F35]" />
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <IntroV3Scroll className="bg-[#503F35] text-white hover:bg-[#3E3027]" />
        </div>
      </section>

      <section className="px-5 py-8 sm:px-8">
        <h2 className="text-2xl text-[#503F35] sm:text-3xl">WHAT’S INCLUDED IN THE $49 INTRO PACK</h2>
        <p className="mt-3 text-base text-[#503F35]">4 professionally instructed reformer Pilates sessions</p>
        <div className="relative mt-5 aspect-[4/5] overflow-hidden sm:aspect-[16/9]">
          <Image src={page.closer.src} alt={page.closer.alt} fill sizes="100vw" className="object-cover" />
        </div>
        <div className="mt-6">
          <IntroV3Scroll className="bg-[#503F35] text-white hover:bg-[#3E3027]" />
        </div>
      </section>

      <section className="bg-[#503F35] px-5 py-8 text-white sm:px-8">
        <h2 className="text-2xl text-white sm:text-3xl">
          NOT INTIMIDATING.
          <br />
          DESIGNED TO HELP YOU START.
        </h2>
        <div className="mt-6">
          <IntroV3Scroll className="bg-white text-[#503F35] hover:bg-[#BFB8A8]" />
        </div>
      </section>

      <section className="px-5 py-8 sm:px-8">
        <h2 className="text-2xl text-[#503F35] sm:text-3xl">FAQ</h2>
        <div className="mt-4 divide-y divide-[#503F35]/15 border-y border-[#503F35]/15">
          {faqs.map((faq) => (
            <details key={faq.q} className="py-3">
              <summary className="cursor-pointer text-base font-medium text-[#503F35]">{faq.q}</summary>
              <p className="mt-2 text-sm text-[#503F35]/80">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="bg-[#503F35] px-5 py-6 text-sm text-white">
        <p>© 2026 REFORMD</p>
        <p className="mt-1 text-white/80">
          {studio.address}, {studio.suburb}
        </p>
      </footer>

      <IntroV3Sticky />
    </div>
  );
}
