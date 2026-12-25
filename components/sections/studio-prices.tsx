import Link from "next/link";

import { LONGER_TERMS_ONLINE, PRICING_TIERS, buyUrl, type PricingGroup, type Studio } from "@/lib/constants";

const GROUPS: { group: PricingGroup; title: string; cta: string }[] = [
  { group: "membership", title: "Weekly memberships", cta: "Join" },
  { group: "student", title: "Student memberships", cta: "Join" },
  { group: "pack", title: "Casual and class packs", cta: "Buy" },
];

const dollars = (p: string) => Number(p.replace(/[^0-9.]/g, ""));

/**
 * Every price for one studio, straight under the studio hero, so a visitor from
 * Google sees what it costs without scrolling. Prices and Mindbody links come
 * from PRICING_TIERS (the same as /pricing); the full page has the 6- and
 * 12-month terms.
 */
export function StudioPrices({ studio }: { studio: Studio }) {
  const intro = PRICING_TIERS.find((t) => t.group === "intro");
  const memberships = PRICING_TIERS.filter((t) => t.group === "membership");
  const from = memberships.map((t) => t.price).sort((a, b) => dollars(a) - dollars(b))[0];
  const longer = memberships.filter((t) => t.longerTerms?.length);
  const longerFrom = longer.flatMap((t) => t.longerTerms!.map((l) => l.price)).sort((a, b) => dollars(a) - dollars(b))[0];

  return (
    <section id="prices" data-studio={studio.slug} data-track-location="studio prices" className="scroll-mt-28 bg-cream">
      <div className="container-tight section">
        <p className="eyebrow">{studio.shortName} prices</p>
        <h2 className="mt-4 text-[2rem] sm:text-4xl">Memberships from {from} a week</h2>
        {intro && (
          <p className="mt-3 max-w-2xl text-charcoal/80">
            New to Reformd? Start with {intro.detail.split(",")[0]} for {intro.price} (
            {intro.note?.toLowerCase().replace(". ", ", ")}).{" "}
            <a href="#claim" className="font-medium text-brown underline underline-offset-4">
              Claim the offer
            </a>
          </p>
        )}

        <div className="mt-8 grid gap-10 lg:grid-cols-3 lg:gap-8">
          {GROUPS.map(({ group, title, cta }) => (
            <div key={group}>
              <h3 className="text-xl">{title}</h3>
              <ul className="mt-3 divide-y divide-brown/10 border-y border-brown/10">
                {PRICING_TIERS.filter((t) => t.group === group).map((t) => (
                  <li key={t.name} className="flex items-center gap-3 py-3">
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-brown">{t.name}</p>
                      <p className="text-xs text-charcoal/70">
                        {t.detail}
                        {t.note ? ` · ${t.note.split(". ")[0]}` : ""}
                      </p>
                    </div>
                    <p className="whitespace-nowrap text-xl font-semibold tabular">
                      {t.price}
                      {t.unit && <span className="text-sm font-normal text-charcoal/70">{t.unit}</span>}
                    </p>
                    <a
                      href={buyUrl(t, studio)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${cta} ${t.name} at ${studio.shortName}, ${t.price}${t.unit ?? ""}`}
                      data-plan={t.name}
                      data-price={`${t.price}${t.unit ?? ""}`}
                      data-term="Standard"
                      data-group={group}
                      className="btn btn-sm btn-outline px-4"
                    >
                      {cta}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-6 text-sm text-charcoal/80">
          Weekly memberships are billed by direct debit. Same prices at both studios.
          {LONGER_TERMS_ONLINE[studio.slug] && longerFrom
            ? ` ${longer.map((t) => t.name).join(", ").replace(/, ([^,]*)$/, " and $1")} also come on 6- and 12-month terms, from ${longerFrom} a week.`
            : ""}{" "}
          <Link href={`/pricing?studio=${studio.slug}`} className="font-medium text-brown underline underline-offset-4">
            Full pricing and terms
          </Link>
        </p>
      </div>
    </section>
  );
}
