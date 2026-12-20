import type { Metadata } from "next";
import Link from "next/link";

import { FirstVisit } from "@/components/sections/first-visit";
import { PageHero } from "@/components/sections/page-hero";
import { ImageSlot } from "@/components/ui/image-slot";
import { CLASS_FORMATS, STUDIO_LIST, STUDIOS, WOMENS_ONLY } from "@/lib/constants";
import { withOg } from "@/lib/meta";

export const metadata: Metadata = withOg({
  title: "Classes",
  description:
    "Reformer Pilates classes at Reformd: Balanced, Dynamic, Ignite, Lift, Recharge and Flow, plus women-only Balanced classes. Every level welcome.",
  alternates: { canonical: "/classes" },
});

export default function ClassesPage() {
  return (
    <>
      <PageHero
        eyebrow="Class formats"
        title={<>A class for every goal.</>}
        lede="Sweat, sculpt or slow down. Every level welcome."
      />

      <section className="bg-cream">
        <div className="container-tight section grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {CLASS_FORMATS.map((format) => (
            <article key={format.slug} id={format.slug} className="flex scroll-mt-24 flex-col">
              <ImageSlot
                src={format.image}
                alt={format.imageAlt ?? `${format.name} class at Reformd Pilates${format.imageStudio ? ` ${STUDIOS[format.imageStudio].shortName}` : ""}`}
                aspect="aspect-[4/5]"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="rounded-sm"
              />
              <h2 className="mt-5 flex flex-wrap items-center gap-3 text-3xl">
                {format.name}
                {format.beginner && (
                  <span className="rounded-full bg-brown px-3 py-1 font-sans text-xs font-semibold normal-case tracking-normal text-cream">
                    Beginners start here
                  </span>
                )}
              </h2>
              {format.variants.length > 0 && (
                <p className="mt-2 text-xs uppercase tracking-[0.16em] text-brown/75">
                  {format.variants.join(" · ")}
                </p>
              )}
              <div className="flex-1">
              <p className="mt-3 text-base leading-relaxed text-charcoal/80">{format.tagline}</p>
              {format.slug === "balanced" && (
                <p className="mt-3 text-base leading-relaxed text-charcoal/80">
                  <strong className="font-semibold text-brown">Women&apos;s Only:</strong> a women-only version
                  runs at {WOMENS_ONLY.studios.length > 1 ? "both studios" : STUDIOS[WOMENS_ONLY.studios[0]].shortName}.{" "}
                  <Link href="#womens-only" className="text-brown underline underline-offset-4">
                    Details →
                  </Link>
                </p>
              )}
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {format.availableAt.map((slug) => (
                  <Link
                    key={slug}
                    href={`/schedule/${slug}`}
                    className="btn btn-sm btn-primary"
                  >
                    Book {STUDIOS[slug].shortName}
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="womens-only" className="scroll-mt-24 border-t border-brown/10 bg-cream">
        <div className="container-tight section">
          <div className="max-w-3xl">
            <p className="eyebrow">Women&apos;s only</p>
            <h2 className="mt-4 text-4xl md:text-5xl">Women-only reformer Pilates.</h2>
            <p className="mt-5 text-lg leading-relaxed text-charcoal/80">
              <strong className="font-semibold text-brown">{WOMENS_ONLY.name}.</strong>{" "}
              {WOMENS_ONLY.description}
            </p>
            <p className="mt-4 text-lg leading-relaxed text-charcoal/80">
              <strong className="font-semibold text-brown">Who it suits:</strong> {WOMENS_ONLY.suits}.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {(WOMENS_ONLY.studios.length ? WOMENS_ONLY.studios : STUDIO_LIST.map((s) => s.slug)).map(
                (slug) => (
                  <Link key={slug} href={`/schedule/${slug}`} className="btn btn-sm btn-primary">
                    {STUDIOS[slug].shortName} class times
                  </Link>
                ),
              )}
            </div>
          </div>
        </div>
      </section>
      <FirstVisit />
    </>
  );
}
