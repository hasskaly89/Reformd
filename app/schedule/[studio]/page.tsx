import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { MindbodySchedule } from "@/components/sections/mindbody-schedule";
import { PageHero } from "@/components/sections/page-hero";
import {
  STUDIOS,
  type StudioSlug,
} from "@/lib/constants";
import { withOg } from "@/lib/meta";

type Props = { params: { studio: string } };

const isStudioSlug = (s: string): s is StudioSlug =>
  s === "cecil-hills" || s === "kings-park";

export function generateStaticParams() {
  return [{ studio: "cecil-hills" }, { studio: "kings-park" }];
}

export function generateMetadata({ params }: Props): Metadata {
  if (!isStudioSlug(params.studio)) return {};
  const studio = STUDIOS[params.studio];
  return withOg({
    title: `Reformer Pilates Timetable ${studio.suburb}`,
    description: `Live class timetable for Reformd Pilates ${studio.shortName}. Book Balanced, Dynamic, Ignite, Lift, Recharge and Flow classes online.`,
    alternates: { canonical: `/schedule/${studio.slug}` },
  });
}

export default function SchedulePage({ params }: Props) {
  if (!isStudioSlug(params.studio)) notFound();
  const studio = STUDIOS[params.studio];
  const otherSlug: StudioSlug =
    studio.slug === "cecil-hills" ? "kings-park" : "cecil-hills";
  const other = STUDIOS[otherSlug];
  const mindbodyTimetableUrl = `https://clients.mindbodyonline.com/classic/mainclass?studioid=${studio.mindbody.studioId}`;

  return (
    <>
      <PageHero
        compact
        eyebrow={`${studio.shortName} · Live schedule`}
        title={<>Book your next class.</>}
        lede="Tap a class to reserve your spot."
      />

      <section className="bg-cream">
        <div className="container-tight pb-10 pt-6 md:py-24">
          {/* Two actions only above the timetable, so the class times start on the first screen */}
          <div className="flex flex-wrap gap-2 sm:gap-3">
            <a
              href={studio.mindbody.introOfferUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-primary"
            >
              New here? 4 classes for $49
            </a>
            <Link
              href={`/schedule/${other.slug}`}
              className="btn btn-sm btn-outline"
            >
              Switch to {other.shortName} →
            </Link>
          </div>

          <div className="mt-6 rounded-lg border border-brown/10 bg-cement-50 p-3 sm:p-4 md:mt-10 md:p-8">
            <MindbodySchedule widgetId={studio.mindbody.scheduleWidgetId} fallbackUrl={mindbodyTimetableUrl} />
          </div>

          <div className="mt-6 flex flex-wrap gap-2 sm:gap-3">
            <a
              href={mindbodyTimetableUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-outline"
            >
              Open in Mindbody ↗
            </a>
            <Link
              href={`/pricing?studio=${studio.slug}`}
              className="btn btn-sm btn-outline"
            >
              See pricing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
