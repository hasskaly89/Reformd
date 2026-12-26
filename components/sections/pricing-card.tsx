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
};

type Props = {
  name: string;
  detail: string;
  featured?: boolean;
  cta: string;
  studioName: string;
  options: PricingCardOption[];
  /** For click tracking: studio slug and pricing group (intro / membership / student / pack) */
  studio?: string;
  group?: string;
  /** Preview of a seasonal offer on this tile: free weeks at the shown weekly price */
  promo?: { label: string; freeWeeks: number };
};

/**
 * One pricing tile. With more than one option it shows a term switch
 * (12 weeks / 6 months / 12 months); the first option renders on the server,
 * so the default price and link work without JavaScript.
 */
export function PricingCard({ name, detail, featured, cta, studioName, options, studio, group, promo }: Props) {
  const [i, setI] = useState(0);
  const o = options[i] ?? options[0];
  const muted = featured ? "text-cream/80" : "text-charcoal/75";
  // "#choose-studio": no studio picked yet, so the button points at the studio switch instead of Mindbody.
  const pending = o.href.startsWith("#");
  const link = pending
    ? { "aria-label": `${cta} ${name}: choose your studio first` }
    : {
        "aria-label": `${cta} ${name}${options.length > 1 ? `, ${o.label}` : ""} at ${studioName}, ${o.price}${o.unit ?? ""}`,
        target: "_blank",
        rel: "noopener noreferrer",
        "data-plan": name,
        "data-price": `${o.price}${o.unit ?? ""}`,
        "data-term": o.label,
        "data-group": group,
        "data-studio": studio,
      };

  return (
    <article
      className={`flex flex-col rounded-sm border p-6 ${
        featured ? "border-brown bg-brown text-cream" : "border-brown/15 bg-cement-50"
      }`}
    >
      {promo && (
        <p className={`-mx-6 -mt-6 mb-5 rounded-t-sm px-6 py-2 text-xs font-semibold uppercase tracking-wide ${featured ? "bg-cream text-brown" : "bg-brown text-cream"}`}>
          {promo.label} · {promo.freeWeeks} free weeks
        </p>
      )}
      <h3 className={`text-lg ${featured ? "!text-cream" : ""}`}>{name}</h3>
      <p className={`mt-1 text-sm ${muted}`}>{detail}</p>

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
      {promo && o.unit === "/wk" && (
        <p className={`mt-2 text-sm font-semibold ${featured ? "text-cream" : "text-brown"}`}>
          Save ${(promo.freeWeeks * Number(o.price.replace(/[^0-9.]/g, ""))).toLocaleString("en-AU")} in your first 4 months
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
        {...link}
        className={`btn btn-sm mt-6 w-full ${featured ? "btn-light" : "btn-primary"}`}
      >
        {cta}
      </a>
    </article>
  );
}
