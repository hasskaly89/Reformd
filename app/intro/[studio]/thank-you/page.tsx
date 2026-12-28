import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { IntroThankYou } from "@/components/intro/intro-thank-you";
import { STUDIO_LIST } from "@/lib/constants";
import { introStudio, introThankYouPath } from "@/lib/intro-landings";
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
      title: `Buy your intro pack at ${studio.shortName}`,
      description: `Buy 4 reformer Pilates sessions for $49 at Reformd ${studio.shortName}, then book your first class.`,
      alternates: { canonical: introThankYouPath(studio.slug) },
    }),
    robots: { index: false, follow: false },
  };
}

export default function IntroThankYouPage({ params }: Props) {
  const studio = introStudio(params.studio);
  if (!studio) notFound();
  return <IntroThankYou studio={studio} />;
}
