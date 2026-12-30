import type { Metadata } from "next";

import { IntroV2 } from "@/components/intro/intro-v2";
import { withOg } from "@/lib/meta";

export const metadata: Metadata = {
  ...withOg({
    title: "4 classes for $49 at Cecil Hills",
    description: "New clients only. No lock-in. 4 reformer Pilates classes for $49 at Reformd Cecil Hills.",
    alternates: { canonical: "/intro/cecil-hills/v2" },
  }),
  robots: { index: false, follow: false },
};

export default function CecilHillsV2Page() {
  return <IntroV2 slug="cecil-hills" />;
}
