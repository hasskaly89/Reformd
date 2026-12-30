import type { Metadata } from "next";

import { IntroV4 } from "@/components/intro/intro-v4";
import { withOg } from "@/lib/meta";

export const metadata: Metadata = {
  ...withOg({
    title: "4 sessions for $49 at Kings Park",
    description: "New clients only. No lock-in. Experience Reformd in Kings Park with 4 sessions for $49.",
    alternates: { canonical: "/intro/kings-park/v4" },
  }),
  robots: { index: false, follow: false },
};

export default function KingsParkV4Page() {
  return <IntroV4 slug="kings-park" />;
}
