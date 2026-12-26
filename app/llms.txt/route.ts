import {
  CLASSPASS_RATINGS,
  CLASS_FORMATS,
  CRECHE,
  FIRST_VISIT,
  LONGER_TERMS_ONLINE,
  PHONE,
  PRICING_TIERS,
  SITE_NAME,
  SITE_URL,
  STUDIO_LIST,
  STUDIOS,
  WOMENS_ONLY,
} from "@/lib/constants";

/**
 * /llms.txt: a plain-text summary of the site for AI assistants and answer
 * engines (https://llmstxt.org). Built from lib/constants.ts, the same source
 * as the pages and JSON-LD, so it can't drift from what the site says.
 */
export const dynamic = "force-static";

const url = (path: string) => `${SITE_URL}${path}`;

function body() {
  const tier = (name: string) => PRICING_TIERS.find((t) => t.name === name);
  const price = (name: string) => {
    const t = tier(name);
    return t ? `${t.price}${t.unit ?? ""}` : "";
  };
  const memberships = PRICING_TIERS.filter((t) => t.group === "membership")
    .map((t) => `${t.name} (${t.detail.toLowerCase()}) ${t.price}${t.unit ?? ""}`)
    .join("; ");
  const longerAt = STUDIO_LIST.filter((s) => LONGER_TERMS_ONLINE[s.slug]);
  const longer = PRICING_TIERS.filter((t) => t.longerTerms?.length)
    .map((t) => `${t.name} ${t.longerTerms!.map((l) => `${l.label} ${l.price}${t.unit ?? ""}`).join(", ")}`)
    .join("; ");
  const longerLine = longerAt.length
    ? `\n- Longer terms, cheaper per week (${longerAt.map((s) => s.shortName).join(" and ")}): ${longer}.`
    : "";
  const packs = PRICING_TIERS.filter((t) => t.group === "pack")
    .map((t) => `${t.name} ${t.price}`)
    .join("; ");

  const studios = STUDIO_LIST.map((s) => {
    const rating = CLASSPASS_RATINGS.find((r) => r.studio === s.slug);
    return [
      `### ${s.name}`,
      `- Address: ${s.address}, ${s.suburb} ${s.state} ${s.postcode}`,
      `- Phone: ${s.phone}`,
      `- Email: ${s.email}`,
      `- Instagram: https://www.instagram.com/${s.instagram}/`,
      `- Nearby: ${s.nearby.join(", ")}`,
      ...(rating ? [`- ClassPass rating: ${rating.rating} from ${rating.count} ratings`] : []),
      `- [Studio page](${url(`/studios/${s.slug}`)}): map, hours, facilities, FAQs`,
      `- [Live timetable](${url(`/schedule/${s.slug}`)}) · [Pricing](${url(`/pricing?studio=${s.slug}`)})`,
    ].join("\n");
  }).join("\n\n");

  const classes = CLASS_FORMATS.map(
    (c) => `- ${c.name}${c.variants.length ? ` (${c.variants.join(", ")})` : ""}: ${c.tagline}${c.beginner ? " Best first class for beginners." : ""}`,
  ).join("\n");

  return `# ${SITE_NAME}

> Boutique reformer Pilates in Western Sydney, with studios in Cecil Hills and Kings Park. Small classes, every level welcome. New clients can try 4 classes for ${price("Intro Offer")}.

## Studios

${studios}

## Classes

Each class runs ${FIRST_VISIT.classMinutes} minutes. [All classes](${url("/classes")})

${classes}

### Women-only classes

${WOMENS_ONLY.name}: ${WOMENS_ONLY.description} Suits ${WOMENS_ONLY.suits}.${WOMENS_ONLY.studios.length ? ` Runs at ${WOMENS_ONLY.studios.map((s) => STUDIOS[s].shortName).join(" and ")}.` : ""} [Details](${url("/classes#womens-only")})

## First visit

- Start with Balanced.
- Arrive ${FIRST_VISIT.arriveEarlyMinutes} minutes early to check in and get settled (${FIRST_VISIT.returningArriveMinutes} minutes for later classes).
- More than ${FIRST_VISIT.lateEntryMinutes} minutes late may mean no entry, at the instructor's discretion.
- Grip socks are required. ${FIRST_VISIT.forSale} are for sale at the front desk.

## Pricing (same at both studios, AUD)

- Intro offer: 4 classes for ${price("Intro Offer")}. ${tier("Intro Offer")?.note ?? ""}.
- Weekly memberships (direct debit): ${memberships}.${longerLine}
- Casual and packs: ${packs}.
- Student memberships are available for current uni or TAFE students.

## Creche

Supervised creche at both studios, ${CRECHE.days} at ${CRECHE.times.join(" and ")}. ${CRECHE.price} a session, free with an ${CRECHE.freeWith} membership. [Creche details](${url("/creche")})

## Other pages

- [Private sessions and events](${url("/private-sessions")}): 1:1 and 2:1 reformer sessions, private group classes.
- [About](${url("/about")})
- [Contact](${url("/contact")}): ${PHONE}
- Bookings and memberships are handled by Mindbody; book from the studio timetable pages above.
`;
}

export function GET() {
  return new Response(body(), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
