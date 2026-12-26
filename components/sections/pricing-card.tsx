"use client";

import { useState } from "react";

export type PricingCardOption = {
  /** Toggle label, e.g. "12 weeks" */
  label: string;
  price: string;
  unit?: string;
  note?: string;
  href: string;
  /** e.g. "Save 13%" against the shortest term */
  save?: string;
  /** A limited-time label shown above the price, e.g. "Boxing Day offer" */
  badge?: string;
  /** A short offer line shown in a box under the price, e.g. "4 weeks free" */
  highlight?: string;
  highlightDetail?: string;
};

type Props = {
  name: string;
  detail: string;
  featured?: boolean;
  cta: string;
  studioName: string;
  options: PricingCardOption[];
};

/**
 * One pricing tile. With more than one option it shows a term switch
 * (12 weeks / 6 months / 12 months); the first option renders on the server,
 * so the default price and link work without JavaScript.
 */
export function PricingCard({ name, detail, featured, cta, studioName, options }: Props) {
  const [i, setI] = useState(0);
  const o = options[i] ?? options[0];
  const muted = featured ? "text-cream/80" : "text-charcoal/75";

  return (
    <article
      className={`flex flex-col rounded-sm border p-6 ${
        featured ? "border-brown bg-brown text-cream" : "border-brown/15 bg-cement-50"
      }`}
    >
      <h3 className={`text-lg ${featured ? "!text-cream" : ""}`}>{name}</h3>
      <p className={`mt-1 text-sm ${muted}`}>{detail}</p>
      {o.badge && (
        <p
          className={`mt-4 inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-semibold ${
            featured ? "bg-cream text-brown" : "bg-brown text-cream"
          }`}
        >
          {o.badge}
        </p>
      )}

      <p className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="tabular text-4xl font-semibold">{o.price}</span>
        {o.unit && <span className="text-sm opacity-75">{o.unit}</span>}
        {o.save && (
          <span
            className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
              featured ? "bg-cream text-brown" : "bg-brown text-cream"
            }`}
          >
            {o.save}
          </span>
        )}
      </p>
      {o.highlight && (
        <p
          className={`mt-3 rounded-sm border px-3 py-2 text-sm ${
            featured ? "border-cream/40 bg-cream/10 text-cream" : "border-brown/25 bg-cream text-brown"
          }`}
        >
          <strong className="block text-base font-semibold">{o.highlight}</strong>
          {o.highlightDetail}
        </p>
      )}
      {o.note && <p className={`mt-2 text-xs ${featured ? "text-cream/75" : "text-brown/75"}`}>{o.note}</p>}
      {options.length > 1 && (
        <div
          role="radiogroup"
          aria-label={`${name} term`}
          className={`mt-4 grid grid-flow-col auto-cols-fr rounded-full border p-0.5 text-xs font-semibold whitespace-nowrap ${
            featured ? "border-cream/30" : "border-brown/20"
          }`}
        >
          {options.map((opt, idx) => {
            const on = idx === i;
            return (
              <button
                key={opt.label}
                type="button"
                role="radio"
                aria-checked={on}
                aria-label={opt.label}
                onClick={() => setI(idx)}
                className={`min-h-[40px] rounded-full px-1.5 py-1.5 transition-colors ${
                  on
                    ? featured
                      ? "bg-cream text-brown"
                      : "bg-brown text-cream"
                    : featured
                      ? "text-cream/80 hover:text-cream"
                      : "text-brown/75 hover:text-brown"
                }`}
              >
                {opt.label.replace(" weeks", " wk").replace(" months", " mo")}
              </button>
            );
          })}
        </div>
      )}
      <div className="flex-1" />
      <a
        href={o.href}
        aria-label={`${cta} ${name}${options.length > 1 ? `, ${o.label}` : ""} at ${studioName}, ${o.price}${o.unit ?? ""}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn btn-sm mt-6 w-full ${featured ? "btn-light" : "btn-primary"}`}
      >
        {cta}
      </a>
    </article>
  );
}
