"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { MembershipTerms, type MembershipTerm, type MembershipTermCard } from "@/components/sections/membership-terms";
import { PricingCard } from "@/components/sections/pricing-card";
import type { PricingGroup, StudioSlug } from "@/lib/constants";
import { isStudioSlug } from "@/lib/studio-cookie";
import { readStudio, rememberStudio, timetableHref } from "@/lib/studio-pref";

export type GroupView = {
  group: PricingGroup;
  title: string;
  lede: string;
  cta: string;
  terms: MembershipTerm[];
  cards: MembershipTermCard[];
  standardOnlyNote: string;
};

export type StudioView = { slug: StudioSlug; name: string; suburb: string; crecheUrl: string; groups: GroupView[] };

type Props = { studios: StudioView[]; pendingGroups: GroupView[]; creche: string };

/**
 * One pricing page for both studios. Prices are the same; the studio switch
 * only decides which Mindbody checkout the buttons open. It starts on the
 * visitor's studio (?studio= or the rf_studio cookie); with none known, the
 * buttons send them to the switch first, so nobody buys at the wrong studio.
 */
export function PricingBoard({ studios, pendingGroups, creche }: Props) {
  const [slug, setSlug] = useState<StudioSlug | undefined>();
  const [nudge, setNudge] = useState(false);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("studio");
    if (isStudioSlug(q)) rememberStudio(q);
    setSlug(isStudioSlug(q) ? q : readStudio());
  }, []);

  const studio = studios.find((s) => s.slug === slug);
  const groups = studio?.groups ?? pendingGroups;

  function choose(next: StudioSlug) {
    setSlug(next);
    setNudge(false);
    rememberStudio(next);
    const url = new URL(window.location.href);
    url.searchParams.set("studio", next);
    window.history.replaceState(null, "", url);
  }

  // A checkout button pressed before a studio is picked: point at the switch.
  function onClickCapture(e: React.MouseEvent) {
    const a = (e.target as Element).closest('a[href="#choose-studio"]');
    if (!a) return;
    e.preventDefault();
    setNudge(true);
    document.getElementById("choose-studio")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <section className="bg-cream" onClickCapture={onClickCapture}>
      <div className="container-tight pb-10 pt-6 md:py-20">
        <div
          id="choose-studio"
          data-no-reveal
          className={`scroll-mt-28 rounded-lg border p-4 transition-colors sm:p-5 ${
            nudge ? "border-brown bg-cement-100" : "border-brown/15 bg-cement-50"
          }`}
        >
          <p className="font-medium text-brown">{studio ? "Checking out at" : "Which studio will you train at?"}</p>
          <div role="radiogroup" aria-label="Studio" className="mt-3 grid max-w-md grid-cols-2 gap-1 rounded-full border border-brown/20 bg-cream p-1">
            {studios.map((s) => {
              const on = s.slug === slug;
              return (
                <button
                  key={s.slug}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => choose(s.slug)}
                  className={`min-h-[44px] rounded-full px-3 text-sm font-semibold transition-colors ${
                    on ? "bg-brown text-cream" : "text-brown/80 hover:text-brown"
                  }`}
                >
                  {s.name}
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-sm text-charcoal/75">
            {studio
              ? `Same prices at both studios. Buttons below open ${studio.name} checkout on Mindbody.`
              : "Same prices at both studios. Pick one so the buttons open the right checkout."}{" "}
            <Link href={timetableHref(slug)} className="whitespace-nowrap font-medium text-brown underline underline-offset-4">
              {studio ? `${studio.name} timetable` : "See the timetable"}
            </Link>
          </p>
        </div>

        {groups.map(({ group, title, lede, cta, terms, cards, standardOnlyNote }, gi) => (
          <div key={group} className={gi === 0 ? "mt-10 md:mt-14" : "mt-14"} data-studio={slug}>
            <h2 className="text-3xl md:text-4xl">{title}</h2>
            <p className="mt-2 text-charcoal/75">{lede}</p>
            {terms.length > 1 ? (
              <MembershipTerms
                terms={terms}
                cards={cards}
                cta={cta}
                studioName={studio?.name ?? "your studio"}
                studio={slug}
                standardOnlyNote={standardOnlyNote}
              />
            ) : (
              <div
                data-no-reveal
                className={`mt-6 grid gap-4 sm:grid-cols-2 ${
                  cards.length >= 4 ? "lg:grid-cols-4" : cards.length === 3 ? "lg:grid-cols-3" : ""
                }`}
              >
                {cards.map((c) => (
                  <PricingCard
                    key={`${c.name}-${slug ?? "none"}`}
                    name={c.name}
                    detail={c.detail}
                    featured={c.featured}
                    cta={cta}
                    studioName={studio?.name ?? "your studio"}
                    options={[c.byTerm.standard!]}
                    studio={slug}
                    group={group}
                  />
                ))}
              </div>
            )}
          </div>
        ))}

        <div className="mt-14 border-t border-brown/15 pt-8 text-sm text-charcoal/80">
          <p>
            <strong className="font-semibold text-brown">Creche:</strong> {creche} Book creche at{" "}
            {(studio ? [studio] : studios).map((s, i, all) => (
              <span key={s.slug}>
                <a href={s.crecheUrl} target="_blank" rel="noopener noreferrer" className="text-brown underline underline-offset-4">
                  {s.name}
                </a>
                {i < all.length - 1 ? " or " : "."}
              </span>
            ))}
          </p>
          <p className="mt-3 text-xs text-brown/75">
            All prices in AUD. Memberships are billed weekly by direct debit. Purchases are handled by Mindbody.
          </p>
        </div>
      </div>
    </section>
  );
}
