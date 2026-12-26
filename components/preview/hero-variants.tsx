"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { CRECHE, STUDIO_LIST } from "@/lib/constants";

import { HERO_PHOTOS, type HeroPhoto } from "./hero-photos";

/* Preview-only hero layouts for the owner to compare. Copy and prices come from lib/constants. */

function IntroButtons({ light = false }: { light?: boolean }) {
  return (
    <>
      <p className={`mt-8 text-sm font-semibold ${light ? "text-cream" : "text-brown"}`}>Try 4 classes for $49 at:</p>
      <div className="mt-3 grid max-w-md grid-cols-2 gap-3">
        {STUDIO_LIST.map((s) => (
          <a
            key={s.slug}
            href={s.mindbody.introOfferUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Claim 4 classes for $49 at ${s.shortName}`}
            className={`btn ${light ? "btn-light" : "btn-primary"}`}
          >
            {s.shortName} <span aria-hidden>→</span>
          </a>
        ))}
      </div>
      <p className={`mt-2 text-xs ${light ? "text-cream/80" : "text-charcoal/70"}`}>New clients only. Valid 14 days from first use.</p>
    </>
  );
}


/** Full-screen photo hero: the image fills the first screen, text sits on a dark fade. */
export function HeroFullBleed({ photo = "kneeling" }: { photo?: HeroPhoto }) {
  const ph = HERO_PHOTOS[photo];
  return (
    <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-end overflow-hidden md:min-h-[calc(100svh-5rem)]">
      <Image src={ph.src} alt={ph.alt} fill priority sizes="100vw" className="-z-10 object-cover" style={{ objectPosition: ph.pos }} />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal/90 via-charcoal/60 to-charcoal/25 lg:bg-gradient-to-r lg:from-charcoal/80 lg:via-charcoal/40 lg:to-transparent" />
      <div className="container-tight w-full pb-12 pt-24 md:pb-16 lg:pb-20">
        <div className="max-w-xl">
          <p className="eyebrow !text-cream/85">Reformer Pilates · Cecil Hills &amp; Kings Park</p>
          <h1 className="mt-5 text-[2.125rem] !text-cream min-[375px]:text-[2.5rem] sm:text-5xl md:text-6xl xl:text-[4rem]">
            Redefine strength, reform your body.
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-cream/85 sm:text-lg">Small classes. Expert instructors. Every level welcome.</p>
          <IntroButtons light />
        </div>
      </div>
    </section>
  );
}

type Slide = { img: string; alt: string; pos: string; eyebrow: string; title: string; body: string; cta: React.ReactNode };

const SLIDES: Slide[] = [
  {
    img: "/images/shoot/dynamic-kneeling-class.jpg",
    alt: "Member kneeling on a reformer pulling the straps in a Dynamic class",
    pos: "60% 30%",
    eyebrow: "Reformer Pilates · Cecil Hills & Kings Park",
    title: "Redefine strength, reform your body.",
    body: "Small classes. Expert instructors. Every level welcome.",
    cta: <IntroButtons light />,
  },
  {
    img: "/images/studios/cecil-hills-room.jpg",
    alt: "Inside the Reformd Pilates Cecil Hills reformer studio",
    pos: "50% 50%",
    eyebrow: "Two studios",
    title: "Pick your closest studio.",
    body: STUDIO_LIST.map((s) => s.shortName).join(" · "),
    cta: (
      <div className="mt-8 flex flex-wrap gap-3">
        {STUDIO_LIST.map((s) => (
          <Link key={s.slug} href={`/studios/${s.slug}`} className="btn btn-light">
            {s.shortName} →
          </Link>
        ))}
      </div>
    ),
  },
  {
    img: "/images/studios/creche-playroom.jpg",
    alt: "The Reformd creche playroom",
    pos: "50% 50%",
    eyebrow: "Creche",
    title: "Your workout. Their playtime.",
    body: `${CRECHE.days}, ${CRECHE.times.join(" and ")}. ${CRECHE.price} a session, free with ${CRECHE.freeWith}.`,
    cta: (
      <div className="mt-8">
        <Link href="/creche" className="btn btn-light">
          About the creche →
        </Link>
      </div>
    ),
  },
];

/** Sliding hero: three full-screen slides, 6s each, with pause and dots. Stops for reduced-motion users. */
export function HeroSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % SLIDES.length), 6000);
    return () => window.clearInterval(t);
  }, [paused]);
  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights"
      className="relative isolate min-h-[calc(100svh-4rem)] overflow-hidden md:min-h-[calc(100svh-5rem)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
    >
      {SLIDES.map((s, n) => (
        <div
          key={s.title}
          aria-hidden={n !== i}
          className={`absolute inset-0 flex items-end transition-opacity duration-700 ${n === i ? "z-10 opacity-100" : "pointer-events-none opacity-0"}`}
        >
          <Image src={s.img} alt={s.alt} fill priority={n === 0} sizes="100vw" className="-z-10 object-cover" style={{ objectPosition: s.pos }} />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal/90 via-charcoal/60 to-charcoal/25 lg:bg-gradient-to-r lg:from-charcoal/80 lg:via-charcoal/40 lg:to-transparent" />
          <div className="container-tight w-full pb-20 pt-24 lg:pb-24">
            <div className="max-w-xl">
              <p className="eyebrow !text-cream/85">{s.eyebrow}</p>
              {n === 0 ? (
                <h1 className="mt-5 text-[2.125rem] !text-cream min-[375px]:text-[2.5rem] sm:text-5xl md:text-6xl xl:text-[4rem]">{s.title}</h1>
              ) : (
                <p className="mt-5 font-display text-[2.125rem] font-semibold uppercase leading-[1.05] text-cream min-[375px]:text-[2.5rem] sm:text-5xl md:text-6xl xl:text-[4rem]">{s.title}</p>
              )}
              <p className="mt-5 max-w-md text-base leading-relaxed text-cream/85 sm:text-lg">{s.body}</p>
              {s.cta}
            </div>
          </div>
        </div>
      ))}
      <div className="container-tight absolute inset-x-0 bottom-6 z-20 flex items-center gap-3">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/40 text-cream"
          aria-label={paused ? "Play slides" : "Pause slides"}
        >
          {paused ? "▶" : "❚❚"}
        </button>
        {SLIDES.map((s, n) => (
          <button
            key={s.title}
            type="button"
            onClick={() => setI(n)}
            aria-label={`Show slide ${n + 1}`}
            aria-current={n === i}
            className="inline-flex h-11 w-8 items-center justify-center"
          >
            <span className={`block h-2 rounded-full transition-all ${n === i ? "w-6 bg-cream" : "w-2 bg-cream/50"}`} />
          </button>
        ))}
      </div>
    </section>
  );
}
