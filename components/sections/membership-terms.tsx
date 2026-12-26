"use client";

import { useState } from "react";

import {
  PricingCard,
  type PricingCardOption,
} from "@/components/sections/pricing-card";

export type MembershipTermCard = {
  name: string;
  detail: string;
  featured?: boolean;
  /** Price option per term key; a tier missing a key isn't offered on that term */
  byTerm: Record<string, PricingCardOption | undefined>;
};

export type MembershipTerm = {
  key: string;
  /** Switch label, e.g. "12 months" */
  label: string;
  /** Small line under the label, e.g. "Save up to 17%" */
  hint?: string;
};

type Props = {
  terms: MembershipTerm[];
  cards: MembershipTermCard[];
  cta: string;
  studioName: string;
  /** Shown under the cards when a longer term hides some tiers */
  standardOnlyNote?: string;
  /** Shown above the cards on the first term when a tier there has a different minimum (e.g. Lite, 26 weeks) */
  firstTermNote?: string;
};

/**
 * Memberships with one term switch for the whole group (12 weeks / 6 months /
 * 12 months). The first term renders on the server, so prices and Join links
 * work without JavaScript; longer terms show only the tiers offered on them.
 */
export function MembershipTerms({
  terms,
  cards,
  cta,
  studioName,
  standardOnlyNote,
  firstTermNote,
}: Props) {
  const [active, setActive] = useState(terms[0]?.key);
  const shown = cards.filter((c) => active && c.byTerm[active]);
  const hidden = cards.length - shown.length;
  const cols =
    shown.length >= 5
      ? "lg:grid-cols-3 xl:grid-cols-5"
      : shown.length === 4
        ? "lg:grid-cols-4"
        : "lg:grid-cols-3";

  return (
    <>
      <div
        role="radiogroup"
        aria-label="Membership term"
        data-no-reveal
        className="mt-6 grid max-w-xl grid-cols-3 gap-1 rounded-full border border-brown/20 bg-cement-50 p-1"
      >
        {terms.map((t) => {
          const on = t.key === active;
          return (
            <button
              key={t.key}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setActive(t.key)}
              className={`flex min-h-[48px] flex-col items-center justify-center rounded-full px-2 py-1.5 text-sm font-semibold leading-tight transition-colors ${
                on ? "bg-brown text-cream" : "text-brown/80 hover:text-brown"
              }`}
            >
              {t.label}
              {t.hint && (
                <span
                  className={`mt-0.5 text-[11px] font-medium ${on ? "text-cream/80" : "text-brown/65"}`}
                >
                  {t.hint}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {firstTermNote && active === terms[0]?.key && (
        <p className="mt-4 text-sm font-medium text-brown">{firstTermNote}</p>
      )}
      <div data-no-reveal className={`mt-6 grid gap-4 sm:grid-cols-2 ${cols}`}>
        {shown.map((c) => (
          <PricingCard
            key={`${c.name}-${active}`}
            name={c.name}
            detail={c.detail}
            featured={c.featured}
            cta={cta}
            studioName={studioName}
            options={[c.byTerm[active!]!]}
          />
        ))}
      </div>
      {hidden > 0 && standardOnlyNote && (
        <p className="mt-3 text-sm text-charcoal/75">{standardOnlyNote}</p>
      )}
    </>
  );
}
