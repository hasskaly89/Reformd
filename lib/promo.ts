import type { StudioSlug } from "@/lib/constants";
import { IS_PREVIEW } from "@/lib/site-env";

/**
 * Boxing Day membership offer (owner, 26 Dec 2026).
 *
 * While it runs, the 6- and 12-month membership tiles show the Boxing Day
 * contracts instead of the normal 6- and 12-month ones (Selina switched those
 * off in Mindbody for the offer). At `endsAt` the site switches back by itself:
 * the pricing pages revalidate every minute and the banner checks the clock.
 *
 * Prices: owner confirmed 26 Dec they match the normal 6/12-month prices.
 * Codes: read from each studio's Mindbody contract list 26 Dec (owner's Chrome); every
 * prodid opened the right contract at $43/$39, $65/$60, $79/$74. Codes differ by studio.
 * Prices and Mindbody codes MUST come from the owner / Mindbody. Until a term
 * has both, production hides that 6/12-month option (so nobody lands on
 * Mindbody's "pick a contract" list) and previews show "TBC" placeholders.
 */
export type PromoTerm = {
  /** e.g. "$39" a week; null until confirmed */
  price: string | null;
  /** Mindbody contract code per studio; null until confirmed */
  contractIds: Record<StudioSlug, number | null>;
};

export const BOXING_DAY = {
  name: "Boxing Day offer",
  /** Ended early by the owner, 27 Dec (was planned for 12:01am 29 Dec AEDT). Banner and offer tiles are off. */
  endsAt: "2026-12-27T12:00:00Z",
  endsLabel: "Ends 28 Dec",
  /** Owner's terms (26 Dec, relayed via the PR #8 session; confirm wording with the owner before merge). */
  /** The tile highlight: 1 free week a month for the first 4 months = 4 free weeks (weeks 1, 5, 9, 13). */
  highlight: "4 weeks free",
  highlightDetail: "1 free week a month for your first 4 months",
  shortTerms: "New memberships only.",
  fullTerms:
    "New memberships only. Includes 1 free week per month for the first 4 months (Week 1 is $0 at checkout; Weeks 5, 9, and 13 will be adjusted to $0 on your autopay schedule by our team). Standard weekly billing applies for all other weeks and upon renewal.",
  /** Keyed by membership name, then term label ("6 months" / "12 months"). */
  terms: {
    Essentials: {
      "6 months": { price: "$43", contractIds: { "cecil-hills": 147, "kings-park": 149 } },
      "12 months": { price: "$39", contractIds: { "cecil-hills": 148, "kings-park": 150 } },
    },
    Accelerate: {
      "6 months": { price: "$65", contractIds: { "cecil-hills": 149, "kings-park": 151 } },
      "12 months": { price: "$60", contractIds: { "cecil-hills": 150, "kings-park": 152 } },
    },
    Infinite: {
      "6 months": { price: "$79", contractIds: { "cecil-hills": 151, "kings-park": 153 } },
      "12 months": { price: "$74", contractIds: { "cecil-hills": 152, "kings-park": 154 } },
    },
  } as Record<string, Record<string, PromoTerm>>,
};

export const boxingDayLive = (now: number = Date.now()) => now < Date.parse(BOXING_DAY.endsAt);

/** The confirmed offer for a tier/term at a studio, or null if not confirmed yet. */
export function boxingDayTerm(tier: string, term: string, studio: StudioSlug): { price: string; contractId: number } | null {
  const t = BOXING_DAY.terms[tier]?.[term];
  const id = t?.contractIds[studio];
  return t?.price && id ? { price: t.price, contractId: id } : null;
}

/** True when at least one offer term is confirmed at this studio (or always on previews, for review). */
export function boxingDayShowable(studio: StudioSlug): boolean {
  if (!boxingDayLive()) return false;
  if (IS_PREVIEW) return true;
  return Object.entries(BOXING_DAY.terms).some(([tier, terms]) => Object.keys(terms).some((term) => boxingDayTerm(tier, term, studio)));
}
