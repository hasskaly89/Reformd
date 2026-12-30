import Image from "next/image";
import Link from "next/link";

import { IntroFormRightLead } from "@/components/intro/intro-form-right-lead";
import { IntroFormRightScroll } from "@/components/intro/intro-form-right-scroll";
import { ImageSlot } from "@/components/ui/image-slot";
import { STUDIOS } from "@/lib/constants";
import { INTRO_REVIEWS, introHeroImage } from "@/lib/intro-landings";

const studio = STUDIOS["cecil-hills"];

const INCLUDES = [
  "4 professionally instructed reformer Pilates sessions",
  "Small, supportive classes with individual guidance",
  "Personal reformer setup and injury-aware instruction",
  "Suitable for complete beginners and returning clients",
  "Access to our purpose-built Cecil Hills studio",
];

/**
 * Cecil Hills form-right example. Copy follows the live Point Dot page.
 * Preview only. Existing intro routes are unchanged.
 */
export function IntroFormRight() {
  const photo = introHeroImage(studio);

  return (
    <div className="bg-[#BFB8A8] text-[#503F35]">
      <p className="bg-[#503F35] px-4 py-1.5 text-center text-xs text-white">Preview</p>

      <section className="px-4 pb-8 pt-4 sm:px-6 lg:px-8 lg:pb-12 lg:pt-8">
        <div className="mx-auto grid max-w-6xl items-stretch gap-4 lg:grid-cols-2 lg:gap-6">
          <ImageSlot
            src={photo.src}
            alt={photo.alt}
            aspect="aspect-[4/5] max-lg:aspect-[16/10]"
            priority
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="order-2 rounded-[1.75rem] lg:order-1"
          />
          <div className="order-1 rounded-[1.75rem] bg-[#503F35] px-5 py-5 text-white sm:px-8 sm:py-7 lg:order-2">
            <Image src="/images/logo-cement.svg" alt="Reformd" width={148} height={15} className="h-4 w-auto" priority />
            <h1 className="mt-4 text-[1.45rem] leading-[1.05] text-white sm:text-3xl lg:text-[2.15rem]">
              EXPERIENCE REFORMD IN CECIL HILLS WITH
              <br />
              4 SESSIONS FOR $49
            </h1>
            <IntroFormRightLead id="claim-top" />
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-tight section">
          <h2 className="max-w-3xl text-3xl text-[#503F35] sm:text-4xl" style={{ textTransform: "none" }}>
            Luxury Pilates Without the Luxury Price
          </h2>
          <p className="mt-4 max-w-3xl text-base text-[#503F35]/85">
            Reformd combines industry-leading reformer equipment, a beautifully designed studio, and experienced
            instructors who coach with care and precision.
          </p>
          <p className="mt-4 max-w-3xl text-base text-[#503F35]/85">
            The Intro Pack gives you full access to the Reformd experience, so you can feel the difference before deciding
            what’s next.
          </p>
          <ul className="mt-6 grid gap-2 text-base text-[#503F35]">
            <li>Purpose-built studio environment</li>
            <li>Premium reformer equipment</li>
            <li>Highly experienced instructors</li>
          </ul>
        </div>
      </section>

      <section className="bg-[#BFB8A8]">
        <div className="container-tight section">
          <h2 className="max-w-3xl text-3xl text-[#503F35] sm:text-4xl" style={{ textTransform: "none" }}>
            One Studio. Every Level Supported.
          </h2>
          <p className="mt-4 max-w-3xl text-base text-[#503F35]/85">
            Whether it’s your first reformer class or you’re returning with experience, you’ll be supported every step of
            the way. Our instructors guide beginners with clear, confidence-building instruction, while offering
            intelligent progressions for those ready to be challenged, so everyone feels comfortable, capable, and
            supported.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-tight section">
          <h2 className="max-w-3xl text-3xl text-[#503F35] sm:text-4xl">WHAT’S INCLUDED IN THE $49 INTRO PACK</h2>
          <p className="mt-4 text-lg text-[#503F35]">4 professionally instructed reformer Pilates sessions</p>
          <p className="mt-4 max-w-3xl text-base text-[#503F35]/85">
            Your Intro Pack includes four professionally instructed reformer Pilates sessions, giving you a genuine
            experience of the Reformd studio, coaching style, and class environment, without any pressure to commit beyond
            your sessions.
          </p>
          <p className="mt-4 text-base text-[#503F35]">Your Intro Pack includes:</p>
          <ul className="mt-3 grid gap-2 text-base text-[#503F35]">
            {INCLUDES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <IntroFormRightScroll className="mt-8 bg-[#503F35] text-white hover:bg-[#3E3027]" />
        </div>
      </section>

      <section className="bg-[#BFB8A8]">
        <div className="container-tight section">
          <h2 className="max-w-3xl text-3xl text-[#503F35] sm:text-4xl">TRUSTED FOR QUALITY, CARE AND SUPPORT</h2>
          <p className="mt-4 max-w-3xl text-base text-[#503F35]/85">
            People new to Reformd consistently describe the experience as welcoming, professional, and thoughtfully run.
            Many begin feeling unsure, then quickly feel at ease thanks to the instructors, the environment, and the care
            taken in every session, from start to finish.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {INTRO_REVIEWS.map((review) => (
              <figure key={review.name} className="rounded-sm bg-white p-6">
                <blockquote className="text-base leading-relaxed text-[#503F35]">{review.quote}</blockquote>
                <figcaption className="mt-4 text-sm font-medium text-[#503F35]">{review.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-tight section">
          <h2 className="text-3xl text-[#503F35] sm:text-4xl">
            NOT INTIMIDATING.
            <br />
            DESIGNED TO HELP YOU START.
          </h2>
          <p className="mt-4 max-w-3xl text-base text-[#503F35]/85">
            From the studio layout to our equipment and instructors, every detail is designed to remove friction and make
            your first classes feel comfortable and approachable.
          </p>
          <IntroFormRightScroll className="mt-8 bg-[#503F35] text-white hover:bg-[#3E3027]" />
          <p className="mt-3 text-sm text-[#503F35]/80">New clients only · No lock-in</p>
        </div>
      </section>

      <section className="bg-[#BFB8A8]">
        <div className="container-tight section">
          <div className="rounded-[1.75rem] bg-[#503F35] px-5 py-6 text-white sm:px-8 sm:py-8">
            <h2 className="text-3xl text-white sm:text-4xl">START WITH THE $49 INTRO PACK</h2>
            <p className="mt-4 max-w-3xl text-base text-white/90">
              New to Reformd? The Intro Pack is the easiest way to get started. Enjoy four professionally instructed
              reformer Pilates sessions in our Cecil Hills studio, designed to help you feel comfortable, supported, and
              confident from your very first class.
            </p>
            <IntroFormRightLead id="claim-bottom" />
          </div>
        </div>
      </section>

      <footer className="bg-[#503F35] text-sm text-white">
        <div className="container-tight flex flex-col gap-3 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 REFORMD</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/privacy" className="inline-flex min-h-[44px] items-center text-white underline underline-offset-4">
              Privacy Policy
            </Link>
            <a
              href="https://chintro.reformdpilates.com.au/terms-and-conditions/"
              className="inline-flex min-h-[44px] items-center text-white underline underline-offset-4"
            >
              Terms and Conditions
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
