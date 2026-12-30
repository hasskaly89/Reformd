import type { Metadata } from "next";

import { IntroV3 } from "@/components/intro/intro-v3";
import { withOg } from "@/lib/meta";

export const metadata: Metadata = {
  ...withOg({
    title: "4 classes for $49 at Kings Park",
    description: "New clients only. No lock-in. 4 reformer Pilates classes for $49 at Reformd Kings Park.",
    alternates: { canonical: "/intro/kings-park/v3" },
  }),
  robots: { index: false, follow: false },
};

export default function KingsParkV3Page() {
  return <IntroV3 slug="kings-park" />;
}
