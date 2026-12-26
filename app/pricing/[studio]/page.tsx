import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PageHero } from "@/components/sections/page-hero";
import { MembershipTerms, type MembershipTerm, type MembershipTermCard } from "@/components/sections/membership-terms";
import { PricingCard } from "@/components/sections/pricing-card";
import {
  CRECHE,
  LONGER_TERMS_ONLINE,
  PRICING_TIERS,
  STUDIOS,
  buyUrl,
  mindbodyContractUrl,
  type PricingGroup,
  type PricingTier,
  type Studio,
  type StudioSlug,
} from "@/lib/constants";
import { withOg } from "@/lib/meta";
import { BOXING_DAY, boxingDayLive, boxingDayShowable, boxingDayTerm } from "@/lib/promo";
import { IS_PREVIEW } from "@/lib/site-env";

/** Rebuilt at most every minute, so the Boxing Day tiles switch back on time (29 Dec, 12:01am). */
export const revalidate = 60;

type Props = { params: { studio: string } };

const isStudioSlug = (s: string): s is StudioSlug => s === "cecil-hills" || s === "kings-park";

export function generateStaticParams() {
  return [{ studio: "cecil-hills" }, { studio: "kings-park" }];
}

export function generateMetadata({ params }: Props): Metadata {
  if (!isStudioSlug(params.studio)) return {};
  const studio = STUDIOS[params.studio];
  return withOg({
    title: `Reformer Pilates Prices ${studio.suburb}`,
    description: `Reformd Pilates ${studio.shortName} pricing: 4 classes for $49, memberships from $30 a week, student rates and class packs.`,
    alternates: { canonical: `/pricing/${studio.slug}` },
  });
}

const GROUPS: { group: PricingGroup; title: string; lede: string; cta: string }[] = [
  { group: "intro", title: "Intro offer", lede: "New to Reformd? Start here.", cta: "Claim offer" },
  { group: "membership", title: "Memberships", lede: "Weekly direct debit. Best value if you train every week.", cta: "Join" },
  { group: "student", title: "Student memberships", lede: "For current uni or TAFE students.", cta: "Join" },
  { group: "pack", title: "Casual and class packs", lede: "No lock-in. Buy as you go.", cta: "Buy" },
];

const dollars = (p: string) => Number(p.replace(/[^0-9.]/g, ""));

const STANDARD = "standard";

/** 6- and 12-month terms: live once Mindbody sells them online at this studio; always shown on previews for review. */
const longerTermsOn = (studio: Studio) => LONGER_TERMS_ONLINE[studio.slug] || IS_PREVIEW;

/** A tile's price option per term: the standard minimum, then any 6- and 12-month terms. */
function termCard(tier: PricingTier, studio: Studio): MembershipTermCard {
  const byTerm: MembershipTermCard["byTerm"] = {
    [STANDARD]: { label: "Standard", price: tier.price, unit: tier.unit, note: tier.note, href: buyUrl(tier, studio) },
  };
  if (boxingDayLive()) {
    // Boxing Day: the 6/12-month tiles sell the offer contracts. Unconfirmed terms are hidden
    // on production (the normal ones are switched off in Mindbody) and shown as TBC on previews.
    for (const t of tier.longerTerms ?? []) {
      const offer = boxingDayTerm(tier.name, t.label, studio.slug);
      if (!offer && !IS_PREVIEW) continue;
      byTerm[t.label] = {
        label: t.label,
        price: offer?.price ?? BOXING_DAY.terms[tier.name]?.[t.label]?.price ?? "TBC",
        unit: tier.unit,
        note: `${t.label.replace(/s$/, "").replace(" ", "-")} minimum (${t.weeks} weeks). ${BOXING_DAY.shortTerms} ${BOXING_DAY.endsLabel}.`,
        href: offer ? mindbodyContractUrl(studio.mindbody.studioId, offer.contractId) : "#",
        badge: BOXING_DAY.name,
        highlight: BOXING_DAY.highlight,
        highlightDetail: BOXING_DAY.highlightDetail,
      };
    }
  } else if (longerTermsOn(studio)) {
    for (const t of tier.longerTerms ?? []) {
      byTerm[t.label] = {
        label: t.label,
        price: t.price,
        unit: tier.unit,
        note: `${t.label.replace(/s$/, "").replace(" ", "-")} minimum (${t.weeks} weeks).`,
        href: mindbodyContractUrl(studio.mindbody.studioId, t.contractIds[studio.slug]),
      };
    }
  }
  return { name: tier.name, detail: tier.detail, featured: tier.featured, byTerm };
}

/** The term switch: standard first, then each longer term on offer. */
function membershipTerms(tiers: PricingTier[], studio: Studio): MembershipTerm[] {
  const terms: MembershipTerm[] = [{ key: STANDARD, label: "12 weeks" }];
  if (boxingDayLive()) {
    const labels = Array.from(new Set(tiers.flatMap((t) => (t.longerTerms ?? []).map((l) => l.label))));
    for (const label of labels) {
      const any = tiers.some((t) => boxingDayTerm(t.name, label, studio.slug)) || IS_PREVIEW;
      if (any) terms.push({ key: label, label, hint: BOXING_DAY.name });
    }
    return terms;
  }
  if (!longerTermsOn(studio)) return terms;
  const labels = Array.from(new Set(tiers.flatMap((t) => (t.longerTerms ?? []).map((l) => l.label))));
  return [...terms, ...labels.map((label) => ({ key: label, label }))];
}

export default function PricingPage({ params }: Props) {
  if (!isStudioSlug(params.studio)) notFound();
  const studio = STUDIOS[params.studio];
  const other = STUDIOS[studio.slug === "cecil-hills" ? "kings-park" : "cecil-hills"];
  const intro = PRICING_TIERS.find((t) => t.group === "intro");
  const fromWeekly = PRICING_TIERS.filter((t) => t.group === "membership").sort((a, b) => dollars(a.price) - dollars(b.price))[0];

  return (
    <>
      <PageHero
        compact
        eyebrow={`${studio.shortName} · Pricing`}
        title="Simple pricing. No surprises."
        lede={
          intro && fromWeekly
            ? `Start with ${intro.detail.split(",")[0]} for ${intro.price}. Memberships from ${fromWeekly.price} a week. Same prices at both studios.`
            : "Same prices at both studios."
        }
      />

      <section className="bg-cream">
        <div className="container-tight pb-10 pt-6 md:py-24">
          <div className="flex flex-wrap gap-2 sm:gap-3">
            <Link
              href={`/pricing/${other.slug}`}
              className="btn btn-sm btn-outline"
            >
              Switch to {other.shortName} →
            </Link>
            <Link
              href={`/schedule/${studio.slug}`}
              className="btn btn-sm btn-outline"
            >
              See the schedule
            </Link>
          </div>

          {GROUPS.map(({ group, title, lede, cta }, gi) => {
            const tiers = PRICING_TIERS.filter((t) => t.group === group);
            const terms = group === "membership" ? membershipTerms(tiers, studio) : [];
            const standardOnly = tiers.filter((t) => !t.longerTerms?.length).map((t) => t.name);
            // A tier on the first tab whose minimum isn't the tab's 12 weeks (Lite: 26 weeks), so the tab doesn't mislead
            const odd = tiers.filter((t) => t.note && !/^12-week/.test(t.note));
            const firstTermNote = odd.length
              ? `${odd.map((t) => `${t.name} has a ${t.note!.split(".")[0].toLowerCase()}`).join("; ")}. The other plans here are 12 weeks.`
              : undefined;
            return (
              <div
                key={group}
                id={group === "membership" ? "memberships" : undefined}
                className={`${gi === 0 ? "mt-8 md:mt-14" : "mt-14"} scroll-mt-20`}
              >
                <h2 className="text-3xl md:text-4xl">{title}</h2>
                <p className="mt-2 text-charcoal/75">{lede}</p>
                {terms.length > 1 ? (
                  <MembershipTerms
                    terms={terms}
                    cards={tiers.map((t) => termCard(t, studio))}
                    cta={cta}
                    studioName={studio.shortName}
                    firstTermNote={firstTermNote}
                    standardOnlyNote={`${standardOnly.join(" and ")} ${standardOnly.length === 1 ? "is" : "are"} on standard terms only.`}
                  />
                ) : (
                <div
                  className={`mt-6 grid gap-4 sm:grid-cols-2 ${
                    tiers.length >= 4 ? "lg:grid-cols-4" : tiers.length === 3 ? "lg:grid-cols-3" : ""
                  } ${tiers.length === 5 ? "xl:grid-cols-5" : ""}`}
                >
                  {tiers.map((tier) => (
                    <PricingCard
                      key={tier.name}
                      name={tier.name}
                      detail={tier.detail}
                      featured={tier.featured}
                      cta={cta}
                      studioName={studio.shortName}
                      options={[termCard(tier, studio).byTerm[STANDARD]!]}
                    />
                  ))}
                </div>
                )}
                {group === "membership" && boxingDayShowable(studio.slug) && (
                  <p className="mt-3 max-w-3xl text-xs text-brown/75">
                    <strong className="font-semibold">{BOXING_DAY.name}:</strong> {BOXING_DAY.fullTerms} {BOXING_DAY.endsLabel}.
                  </p>
                )}
              </div>
            );
          })}

          <div className="mt-14 border-t border-brown/15 pt-8 text-sm text-charcoal/80">
            <p>
              <strong className="font-semibold text-brown">Creche:</strong> {CRECHE.price} a session,{" "}
              {CRECHE.days} at {CRECHE.times.join(" and ")}. Free with an {CRECHE.freeWith} membership.{" "}
              <a
                href={studio.mindbody.crecheUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brown underline underline-offset-4"
              >
                Book creche
              </a>
            </p>
            <p className="mt-3 text-xs text-brown/75">
              All prices in AUD. Memberships are billed weekly by direct debit. Purchases are handled by Mindbody.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
