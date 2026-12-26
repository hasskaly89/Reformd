import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { HeroFullBleed, HeroSlider } from "@/components/preview/hero-variants";
import { ClassFormats } from "@/components/sections/class-formats";
import { FirstVisit } from "@/components/sections/first-visit";
import { Hero } from "@/components/sections/hero";
import { IntroOffer } from "@/components/sections/intro-offer";
import { StudioLocations } from "@/components/sections/studio-locations";
import { Testimonials } from "@/components/sections/testimonials";
import { ValueProp } from "@/components/sections/value-prop";
import { IS_PREVIEW } from "@/lib/site-env";

/** Preview-only: home page hero layouts for the owner to compare. 404 in production. */
const VARIANTS = {
  current: { label: "Current: text left, photo right", Hero },
  "full-photo": { label: "Full-screen photo", Hero: HeroFullBleed },
  slider: { label: "Sliding photos (3 slides)", Hero: HeroSlider },
} as const;
type Variant = keyof typeof VARIANTS;

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function PreviewHome({ params, searchParams }: { params: { variant: string }; searchParams: { bar?: string } }) {
  if (!IS_PREVIEW || !(params.variant in VARIANTS)) notFound();
  const v = VARIANTS[params.variant as Variant];
  const bar = searchParams.bar === "1";
  return (
    <>
      {/* Optional still offer bar (?bar=1). The seasonal offer would replace this text once the owner gives the offer and dates. */}
      {bar && (
        <a href="/#intro-offer" className="block bg-brown px-4 py-2.5 text-center text-sm font-medium text-cream hover:bg-brown-600">
          New here? 4 classes for $49 <span aria-hidden>→</span>
        </a>
      )}
      <v.Hero />
      <nav aria-label="Compare layouts" className="border-y border-brown/15 bg-white">
        <div className="container-tight flex flex-wrap items-center gap-2 py-3 text-sm">
          <span className="mr-2 font-semibold text-brown">Preview · compare layouts:</span>
          {(Object.keys(VARIANTS) as Variant[]).map((k) => (
            <Link key={k} href={`/preview/home/${k}${bar ? "?bar=1" : ""}`} aria-current={k === params.variant ? "page" : undefined} className={`btn btn-sm ${k === params.variant ? "btn-primary" : "btn-outline"}`}>
              {VARIANTS[k].label}
            </Link>
          ))}
          <Link href={`/preview/home/${params.variant}${bar ? "" : "?bar=1"}`} className="ml-auto text-brown underline underline-offset-4">
            {bar ? "Hide offer bar" : "Show offer bar"}
          </Link>
        </div>
      </nav>
      <ValueProp />
      <ClassFormats />
      <FirstVisit />
      <Testimonials />
      <StudioLocations />
      <IntroOffer />
    </>
  );
}
