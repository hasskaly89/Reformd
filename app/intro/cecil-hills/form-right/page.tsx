import type { Metadata } from "next";

import { IntroFormRight } from "@/components/intro/intro-form-right";
import { withOg } from "@/lib/meta";

export const metadata: Metadata = {
  ...withOg({
    title: "4 sessions for $49 at Cecil Hills",
    description: "EXPERIENCE REFORMD IN CECIL HILLS WITH 4 SESSIONS FOR $49",
    alternates: { canonical: "/intro/cecil-hills/form-right" },
  }),
  robots: { index: false, follow: false },
};

export default function CecilHillsFormRightPage() {
  return <IntroFormRight />;
}
