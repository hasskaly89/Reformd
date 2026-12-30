import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { IntroLanding } from "@/components/intro/intro-landing";
import { STUDIO_LIST } from "@/lib/constants";
import { introPath, introStudio } from "@/lib/intro-landings";
import { withOg } from "@/lib/meta";

type Props = { params: { studio: string } };

export function generateStaticParams() {
  return STUDIO_LIST.map((s) => ({ studio: s.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const studio = introStudio(params.studio);
  if (!studio) return { robots: { index: false, follow: false } };
  return {
    ...withOg({
      title: `4 sessions for $49 at ${studio.shortName}`,
      description: `New clients: 4 reformer Pilates sessions for $49 at Reformd ${studio.shortName}. No lock-in. Buy the intro pack and book your first class.`,
      alternates: { canonical: introPath(studio.slug) },
    }),
    robots: { index: false, follow: false },
  };
}

export default function IntroStudioPage({ params }: Props) {
  const studio = introStudio(params.studio);
  if (!studio) notFound();
  return <IntroLanding studio={studio} />;
}
