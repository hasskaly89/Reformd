import Image from "next/image";

import { IntroV2Sticky } from "@/components/intro/intro-v2-sticky";
import { INTRO_V2_BENEFITS, introV2, introV2Faqs } from "@/lib/intro-v2";
import type { StudioSlug } from "@/lib/constants";

function Claim({ href, light = false }: { href: string; light?: boolean }) {
  return (
    <a
      href={href}
      className={`btn w-full sm:w-auto ${light ? "bg-white text-[#503F35] hover:bg-[#BFB8A8]" : "bg-[#503F35] text-white hover:bg-[#3E3027]"}`}
    >
      GET MY $49 INTRO PACK
    </a>
  );
}

export function IntroV2({ slug }: { slug: StudioSlug }) {
  const page = introV2(slug);
  const { studio } = page;
  const checkout = studio.mindbody.introOfferUrl;
  const faqs = introV2Faqs(studio);

  return (
    <div className="bg-white pb-24 text-[#503F35] lg:pb-0">
      <p className="bg-[#503F35] px-4 py-1.5 text-center text-xs text-white">Preview</p>

      <section className="relative min-h-[calc(100svh-2rem)]">
        <Image
          src={page.hero.src}
          alt={page.hero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/35 to-transparent px-5 pb-8 pt-28 sm:px-8 lg:px-12 lg:pb-12">
          <Image src="/images/logo-cement.svg" alt="Reformd" width={132} height={14} className="h-3.5 w-auto" priority />
          <p className="mt-4 text-xs uppercase tracking-[0.16em] text-white/85">{studio.shortName}</p>
          <h1 className="mt-2 max-w-xl text-[2.4rem] leading-[0.95] text-white sm:text-6xl">4 classes for $49</h1>
          <p className="mt-3 text-base text-white">New clients only · No lock-in</p>
          <div className="mt-5">
            <Claim href={checkout} light />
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
          <Claim href={checkout} />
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
          <Claim href={checkout} />
        </div>
      </section>

      <section className="px-5 py-8 sm:px-8">
        <h2 className="text-2xl text-[#503F35] sm:text-3xl">WHAT’S INCLUDED IN THE $49 INTRO PACK</h2>
        <p className="mt-3 text-base text-[#503F35]">4 professionally instructed reformer Pilates sessions</p>
        <div className="relative mt-5 aspect-[4/5] overflow-hidden sm:aspect-[16/9]">
          <Image src={page.closer.src} alt={page.closer.alt} fill sizes="100vw" className="object-cover" />
        </div>
        <div className="mt-6">
          <Claim href={checkout} />
        </div>
      </section>

      <section className="bg-[#503F35] px-5 py-8 text-white sm:px-8">
        <h2 className="text-2xl text-white sm:text-3xl">
          NOT INTIMIDATING.
          <br />
          DESIGNED TO HELP YOU START.
        </h2>
        <div className="mt-6">
          <Claim href={checkout} light />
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

      <IntroV2Sticky href={checkout} />
    </div>
  );
}
