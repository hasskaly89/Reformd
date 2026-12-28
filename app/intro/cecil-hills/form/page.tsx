import type { Metadata } from "next";

import { IntroFormExample } from "@/components/intro/intro-form-example";
import { withOg } from "@/lib/meta";

export const metadata: Metadata = {
  ...withOg({
    title: "4 sessions for $49 at Cecil Hills",
    description:
      "Experience Reformd in Cecil Hills with 4 sessions for $49. New clients only. No lock-in.",
    alternates: { canonical: "/intro/cecil-hills/form" },
  }),
  robots: { index: false, follow: false },
};

export default function CecilHillsFormExamplePage() {
  return <IntroFormExample />;
}
