import type { Metadata } from "next";

import { PageHero } from "@/components/sections/page-hero";
import { PricingBoard, type GroupView, type StudioView } from "@/components/sections/pricing-board";
import type { MembershipTerm, MembershipTermCard } from "@/components/sections/membership-terms";
import {
  CRECHE,
  LONGER_TERMS_ONLINE,
  PRICING_TIERS,
  STUDIO_LIST,
  buyUrl,
  mindbodyContractUrl,
  type PricingGroup,
  type PricingTier,
  type Studio,
} from "@/lib/constants";
import { withOg } from "@/lib/meta";
import { IS_PREVIEW } from "@/lib/site-env";

const dollars = (p: string) => Number(p.replace(/[^0-9.]/g, ""));
const intro = PRICING_TIERS.find((t) => t.group === "intro");
const fromWeekly = PRICING_TIERS.filter((t) => t.group === "membership").sort((a, b) => dollars(a.price) - dollars(b.price))[0];

export const metadata: Metadata = withOg({
  title: "Reformer Pilates Prices",
  description: `Reformd Pilates pricing: ${intro?.detail.split(",")[0]} for ${intro?.price}, memberships from ${fromWeekly?.price} a week, student rates and class packs. Same prices at Cecil Hills and Kings Park.`,
  alternates: { canonical: "/pricing" },
});

const GROUPS: { group: PricingGroup; title: string; lede: string; cta: string }[] = [
  { group: "intro", title: "Intro offer", lede: "New to Reformd? Start here.", cta: "Claim offer" },
  { group: "membership", title: "Memberships", lede: "Weekly direct debit. Best value if you train every week.", cta: "Join" },
  { group: "student", title: "Student memberships", lede: "For current uni or TAFE students.", cta: "Join" },
  { group: "pack", title: "Casual and class packs", lede: "No lock-in. Buy as you go.", cta: "Buy" },
];

const STANDARD = "standard";
/** Until a studio is picked, checkout buttons point at the studio switch instead of Mindbody. */
const PICK = "#choose-studio";

/** 6- and 12-month terms: live once Mindbody sells them online at this studio; always shown on previews for review. */
const longerTermsOn = (studio: Studio) => LONGER_TERMS_ONLINE[studio.slug] || IS_PREVIEW;

/** A tile's price option per term: the standard minimum, then any 6- and 12-month terms. */
function termCard(tier: PricingTier, studio: Studio, pending: boolean): MembershipTermCard {
  const byTerm: MembershipTermCard["byTerm"] = {
    [STANDARD]: { label: "Standard", price: tier.price, unit: tier.unit, note: tier.note, href: pending ? PICK : buyUrl(tier, studio) },
  };
  if (longerTermsOn(studio)) {
    for (const t of tier.longerTerms ?? []) {
      byTerm[t.label] = {
        label: t.label,
        price: t.price,
        unit: tier.unit,
        note: `${t.label.replace(/s$/, "").replace(" ", "-")} minimum (${t.weeks} weeks).`,
        href: pending ? PICK : mindbodyContractUrl(studio.mindbody.studioId, t.contractIds[studio.slug]),
      };
    }
  }
  return { name: tier.name, detail: tier.detail, featured: tier.featured, byTerm };
}

/** The term switch: standard first, then each longer term on offer. */
function membershipTerms(tiers: PricingTier[], studio: Studio): MembershipTerm[] {
  const terms: MembershipTerm[] = [{ key: STANDARD, label: "12 weeks" }];
  if (!longerTermsOn(studio)) return terms;
  const labels = Array.from(new Set(tiers.flatMap((t) => (t.longerTerms ?? []).map((l) => l.label))));
  return [...terms, ...labels.map((label) => ({ key: label, label }))];
}

function groupViews(studio: Studio, pending: boolean): GroupView[] {
  return GROUPS.map(({ group, title, lede, cta }) => {
    const tiers = PRICING_TIERS.filter((t) => t.group === group);
    const standardOnly = tiers.filter((t) => !t.longerTerms?.length).map((t) => t.name);
    return {
      group,
      title,
      lede,
      cta,
      terms: group === "membership" ? membershipTerms(tiers, studio) : [],
      cards: tiers.map((t) => termCard(t, studio, pending)),
      standardOnlyNote: `${standardOnly.join(" and ")} ${standardOnly.length === 1 ? "is" : "are"} on standard terms only.`,
    };
  });
}

export default function PricingPage() {
  const studios: StudioView[] = STUDIO_LIST.map((s) => ({
    slug: s.slug,
    name: s.shortName,
    suburb: s.region.split(", ")[1] ?? s.suburb,
    crecheUrl: s.mindbody.crecheUrl,
    groups: groupViews(s, false),
  }));

  return (
    <>
      <PageHero
        compact
        eyebrow="Pricing"
        title="Simple pricing. No surprises."
        lede={
          intro && fromWeekly
            ? `Start with ${intro.detail.split(",")[0]} for ${intro.price}. Memberships from ${fromWeekly.price} a week. Same prices at Cecil Hills and Kings Park.`
            : "Same prices at Cecil Hills and Kings Park."
        }
      />
      <PricingBoard
        studios={studios}
        pendingGroups={groupViews(STUDIO_LIST[0], true)}
        creche={`${CRECHE.price} a session, ${CRECHE.days} at ${CRECHE.times.join(" and ")}. Free with an ${CRECHE.freeWith} membership.`}
      />
    </>
  );
}
