/**
 * Site content. Studio details, prices and Mindbody product codes mirror the
 * live site and Mindbody as verified on 1 Nov 2026. Update here, not in
 * components.
 */

export const SITE_NAME = "Reformd Pilates";
export const SITE_TAGLINE = "Redefine strength, reform your body.";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.reformdpilates.com.au";

export const PHONE = "+61 430 496 626";
export const PHONE_HREF = "tel:+61430496626";

/* ------------------------------------------------------------------ */
/* Mindbody URL builders                                               */
/*   stype=40  Contracts: recurring memberships (prodid)               */
/*   stype=41  Services: intro offers, class packs, creche             */
/*             (sTG service group: 24 intro, 26 packs, 27 creche)      */
/* Mixing the two sells the wrong product.                             */
/* ------------------------------------------------------------------ */

const MB = "https://clients.mindbodyonline.com/classic/ws";

/** A membership (contract), preselected in Mindbody checkout */
export const mindbodyContractUrl = (studioId: string, productId: number) =>
  `${MB}?studioid=${studioId}&stype=40&prodid=${productId}`;

/** All memberships at a studio (used where a product code is unconfirmed) */
export const mindbodyContractsUrl = (studioId: string) => `${MB}?studioid=${studioId}&stype=40`;

/** A single service (intro offer) */
export const mindbodyServiceUrl = (studioId: string, groupId: number, productId: number) =>
  `${MB}?studioid=${studioId}&stype=41&sTG=${groupId}&prodId=${productId}`;

/** A service group catalogue (class packs, creche) */
export const mindbodyServiceGroupUrl = (studioId: string, groupId: number) =>
  `${MB}?studioid=${studioId}&stype=41&sTG=${groupId}`;

/** The studio's live schedule on Mindbody */
export const mindbodyScheduleUrl = (studioId: string) =>
  `https://clients.mindbodyonline.com/classic/mainclass?studioid=${studioId}`;

/* ------------------------------------------------------------------ */
/* Studios                                                             */
/* ------------------------------------------------------------------ */

export type StudioSlug = "cecil-hills" | "kings-park";

export type Studio = {
  /** Registered company that runs this studio (ABR, checked by owner 19 Dec 2026). Used in the studio JSON-LD. */
  legalEntity: { name: string; abn: string };
  slug: StudioSlug;
  name: string;
  shortName: string;
  /** Street address, as printed on the live site */
  address: string;
  suburb: string;
  postcode: string;
  state: "NSW";
  phone: string;
  /** Studio email, shown on /contact and in the studio JSON-LD (owner approved 20 Dec 2026) */
  email: string;
  /** Google Maps embed query (`output=embed`) */
  mapsEmbed: string;
  /**
   * Class times: first class start to last class end, from the studio's
   * Mindbody schedule (week of 2 Nov 2026). Keep in sync with Google.
   */
  hours: { day: string; open: string }[];
  facilities: string[];
  /** One-line studio intro */
  blurb: string;
  /** Studio photo under /public */
  image: string;
  /**
   * Verified map pin for schema.org geo. Omit rather than guess: a wrong pin is
   * worse than none (the address alone identifies the studio).
   */
  geo?: { lat: number; lng: number };
  /** Council area + region, for local copy */
  region: string;
  /** Neighbouring suburbs, for local SEO copy + schema areaServed */
  nearby: string[];
  /** Studio Instagram handle (no @). Kings Park: reformdpilates_kingspark (owner, 20 Dec 2026) */
  instagram: string;
  /** Google Maps listing, for "read our reviews" links */
  googleReviewsUrl: string;
  mindbody: {
    studioId: string;
    /** Branded Web widget id for the embedded schedule */
    scheduleWidgetId: string;
    /** "Intro Offer | 4 for $49" at this studio (verified 1 Nov 2026) */
    introOfferUrl: string;
    /** Class Packs catalogue (verified 1 Nov 2026) */
    classPacksUrl: string;
    /** "Creche | 1 Class" ($5) (verified 1 Nov 2026) */
    crecheUrl: string;
    /** Live schedule on Mindbody, fallback if the widget fails */
    scheduleUrl: string;
    /** All memberships at this studio */
    contractsUrl: string;
  };
};

const mindbodyFor = (studioId: string, scheduleWidgetId: string, introProductId: number) => ({
  studioId,
  scheduleWidgetId,
  introOfferUrl: mindbodyServiceUrl(studioId, 24, introProductId),
  classPacksUrl: mindbodyServiceGroupUrl(studioId, 26),
  crecheUrl: mindbodyServiceGroupUrl(studioId, 27),
  scheduleUrl: mindbodyScheduleUrl(studioId),
  contractsUrl: mindbodyContractsUrl(studioId),
});

export const STUDIOS: Record<StudioSlug, Studio> = {
  "cecil-hills": {
    slug: "cecil-hills",
    legalEntity: { name: "REFORMD PILATES STUDIO PTY LTD", abn: "81 680 616 853" },
    name: "Reformd Pilates Cecil Hills",
    shortName: "Cecil Hills",
    address: "Shop 1A, Cecil Hills Shopping Centre, 1 Lancaster Ave",
    suburb: "Cecil Hills",
    postcode: "2171",
    state: "NSW",
    phone: PHONE,
    email: "cecilhills@reformdpilates.com.au",
    mapsEmbed:
      "https://www.google.com/maps?q=Shop+1A+Cecil+Hills+Shopping+Centre,+1+Lancaster+Ave,+Cecil+Hills+NSW+2171&output=embed",
    hours: [
      // Updated from the studio team, 16 Dec 2026
      { day: "Monday", open: "6:00am to 7:20pm" },
      { day: "Tuesday", open: "5:00am to 8:20pm" },
      { day: "Wednesday", open: "6:00am to 7:20pm" },
      { day: "Thursday", open: "5:00am to 8:20pm" },
      { day: "Friday", open: "6:00am to 6:20pm" },
      { day: "Saturday", open: "7:00am to 10:50am" },
      { day: "Sunday", open: "7:00am to 9:50am" },
    ],
    facilities: [
      "Soundproof creche (Mon to Fri, 8:30am and 9:30am)",
      "Showers and change rooms",
      "Free on-site parking",
    ],
    blurb: "Our flagship studio, where Reformd began. The full class lineup, plus a soundproof creche.",
    image: "/images/studios/cecil-hills-room.jpg",
    // geo: TODO(owner) confirm the Cecil Hills pin from Google Business Profile
    region: "Liverpool, South-West Sydney",
    nearby: ["Abbotsbury", "Cecil Park", "Edensor Park", "Bonnyrigg Heights", "Green Valley", "Elizabeth Hills"],
    instagram: "reformdpilatesstudio",
    googleReviewsUrl: "https://www.google.com/maps/search/?api=1&query=Reformd+Pilates+Cecil+Hills",
    mindbody: mindbodyFor("5741473", "047812b344", 100041),
  },
  "kings-park": {
    slug: "kings-park",
    legalEntity: { name: "REFORMD PILATES STUDIO KP PTY LTD", abn: "50 690 177 149" },
    name: "Reformd Pilates Kings Park",
    shortName: "Kings Park",
    address: "6/2 Garling Rd",
    suburb: "Kings Park",
    postcode: "2148",
    state: "NSW",
    phone: PHONE,
    email: "kingspark@reformdpilates.com.au",
    mapsEmbed:
      "https://www.google.com/maps?q=6/2+Garling+Rd,+Kings+Park+NSW+2148&output=embed",
    hours: [
      // Updated from the studio team, 16 Dec 2026
      { day: "Monday", open: "6:00am to 7:50pm" },
      { day: "Tuesday", open: "5:00am to 7:50pm" },
      { day: "Wednesday", open: "6:00am to 7:50pm" },
      { day: "Thursday", open: "6:00am to 7:50pm" },
      { day: "Friday", open: "6:00am to 10:20am" },
      { day: "Saturday", open: "7:00am to 10:50am" },
      { day: "Sunday", open: "7:00am to 9:50am" },
    ],
    facilities: [
      "Creche (Mon to Fri, 8:30am and 9:30am)",
      "Showers and change rooms",
      "Street parking",
    ],
    blurb: "Reformer Pilates for Blacktown and the north-west. Same small classes, same weekday creche.",
    image: "/images/studios/kings-park-room.jpg",
    // Google Maps pin for 6/2 Garling Rd (verified in the 2 Nov preview audit)
    geo: { lat: -33.7453629, lng: 150.9154175 },
    region: "Blacktown, Western Sydney",
    nearby: ["Blacktown", "Quakers Hill", "Marayong", "Kings Langley", "Acacia Gardens", "Glenwood"],
    instagram: "reformdpilates_kingspark",
    googleReviewsUrl: "https://www.google.com/maps/search/?api=1&query=Reformd+Pilates+Kings+Park",
    mindbody: mindbodyFor("5749916", "20429556a3a", 100111),
  },
};

export const STUDIO_LIST: Studio[] = [STUDIOS["cecil-hills"], STUDIOS["kings-park"]];

/** First-visit facts, confirmed by the owner 9 Nov 2026. Used by the First Visit section and studio FAQs. */
export const FIRST_VISIT = {
  classMinutes: 50,
  arriveEarlyMinutes: 10,
  /** After the first class (owner, 18 Dec 2026) */
  returningArriveMinutes: 5,
  /** More than this late may be refused entry, at the instructor's discretion */
  lateEntryMinutes: 5,
  /** Sold at the front desk */
  forSale: "Grip socks and towels",
};

/** Women's-only class. Wording from the owner's live Classes page (checked 16 Dec 2026). */
export const WOMENS_ONLY = {
  name: "Balanced | Women's Only",
  description:
    "Everything you love about Balanced | Foundation, in a space designed just for you. A dedicated women's reformer class that is welcoming, intentional and completely judgement-free. All levels welcome.",
  /** Who it suits (owner, 16 Dec 2026) */
  suits: "beginners and women who want a female-only space",
  /** Studios that run it (owner confirmed both, 16 Dec 2026). Drives studio FAQs and FAQPage schema. */
  studios: ["cecil-hills", "kings-park"] as StudioSlug[],
};

/** Creche runs at both studios alongside the 8:30 and 9:30 classes */
/**
 * Boxing Day offer: terms from the owner, 26 Dec 2026, verbatim.
 * Not live: `live` stays false until the owner confirms start/end dates, studios and which memberships count.
 * On previews it shows only with ?promo=boxing-day on /pricing.
 */
export const BOXING_DAY_OFFER = {
  live: false,
  name: "Boxing Day Offer",
  freeWeeks: 4,
  headline: "1 free week a month for your first 4 months",
  terms:
    "New memberships only. Includes 1 free week per month for the first 4 months (Week 1 is $0 at checkout; Weeks 5, 9, and 13 will be adjusted to $0 on your autopay schedule by our team). Standard weekly billing applies for all other weeks and upon renewal.",
  /** Owner to confirm */
  dates: null as null | { start: string; end: string },
  groups: ["membership"] as PricingGroup[],
};

export const CRECHE = {
  days: "Monday to Friday",
  times: ["8:30am", "9:30am"],
  price: "$5",
  /** Membership that includes creche at no extra cost */
  freeWith: "Infinite",
};

/* ------------------------------------------------------------------ */
/* Pricing: identical at both studios; product codes differ per studio */
/* ------------------------------------------------------------------ */

export type PricingGroup = "intro" | "membership" | "student" | "pack";

export type PricingTier = {
  group: PricingGroup;
  name: string;
  /** What you get, e.g. "2 classes per week" */
  detail: string;
  price: string;
  unit?: string;
  note?: string;
  featured?: boolean;
  /**
   * Mindbody contract id per studio. `null` = code not confirmed after the
   * 2 Nov link check; links to that studio's membership list instead.
   */
  contractIds?: Record<StudioSlug, number | null>;
  /** 6- and 12-month versions of a membership (cheaper per week). Shown only where LONGER_TERMS_ONLINE is on. */
  longerTerms?: TermOption[];
};

export type TermOption = {
  /** e.g. "6 months" */
  label: string;
  weeks: number;
  price: string;
  contractIds: Record<StudioSlug, number>;
};

/**
 * Switch for the 6- and 12-month membership terms on /pricing. Mindbody has
 * them (owner's table, 19 Dec); owner confirmed Sell Online is on at both
 * studios (25 Dec), so the term switch is live. Set a studio to false to hide it.
 * Preview deployments always show them, so the layout can be reviewed.
 */
export const LONGER_TERMS_ONLINE: Record<StudioSlug, boolean> = {
  "cecil-hills": true,
  "kings-park": true,
};

export const PRICING_TIERS: PricingTier[] = [
  { group: "intro", name: "Intro Offer", detail: "4 classes, any format", price: "$49", note: "New clients only. 14 days from first use", featured: true },
  { group: "membership", name: "Lite", detail: "1 class per week", price: "$30", unit: "/wk", note: "26-week minimum", contractIds: { "cecil-hills": 136, "kings-park": 136 } },
  { group: "membership", name: "Essentials", detail: "2 classes per week", price: "$47", unit: "/wk", note: "12-week minimum", contractIds: { "cecil-hills": 130, "kings-park": 130 }, longerTerms: [{ label: "6 months", weeks: 26, price: "$43", contractIds: { "cecil-hills": 141, "kings-park": 143 } }, { label: "12 months", weeks: 52, price: "$39", contractIds: { "cecil-hills": 142, "kings-park": 144 } }] },
  { group: "membership", name: "Elevate", detail: "3 classes per week", price: "$65", unit: "/wk", note: "12-week minimum", contractIds: { "cecil-hills": 131, "kings-park": 131 } },
  { group: "membership", name: "Accelerate", detail: "4 classes per week", price: "$69", unit: "/wk", note: "12-week minimum", contractIds: { "cecil-hills": 137, "kings-park": 139 }, longerTerms: [{ label: "6 months", weeks: 26, price: "$65", contractIds: { "cecil-hills": 143, "kings-park": 145 } }, { label: "12 months", weeks: 52, price: "$60", contractIds: { "cecil-hills": 144, "kings-park": 146 } }] },
  { group: "membership", name: "Infinite", detail: "Unlimited classes, free creche", price: "$85", unit: "/wk", note: "12-week minimum", featured: true, contractIds: { "cecil-hills": 132, "kings-park": 132 }, longerTerms: [{ label: "6 months", weeks: 26, price: "$79", contractIds: { "cecil-hills": 145, "kings-park": 147 } }, { label: "12 months", weeks: 52, price: "$74", contractIds: { "cecil-hills": 146, "kings-park": 148 } }] },
  { group: "student", name: "Essentials Student", detail: "2 classes per week", price: "$40", unit: "/wk", note: "12-week minimum. Uni or TAFE students", contractIds: { "cecil-hills": 138, "kings-park": 140 } },
  { group: "student", name: "Elevate Student", detail: "3 classes per week", price: "$45", unit: "/wk", note: "12-week minimum. Uni or TAFE students", contractIds: { "cecil-hills": 139, "kings-park": 141 } },
  { group: "student", name: "Infinite Student", detail: "Unlimited classes, free creche", price: "$65", unit: "/wk", note: "12-week minimum. Uni or TAFE students", contractIds: { "cecil-hills": 140, "kings-park": 142 } },
  { group: "pack", name: "Casual", detail: "1 class", price: "$35", note: "1-week expiry" },
  { group: "pack", name: "10 Class Pack", detail: "10 classes", price: "$310", note: "12 months from first use" },
  { group: "pack", name: "20 Class Pack", detail: "20 classes", price: "$599", note: "12 months from first use" },
  { group: "pack", name: "50 Class Pack", detail: "50 classes", price: "$1,250", note: "12 months from first use" },
];

/** Where a pricing tile sends people in Mindbody for a given studio */
export function buyUrl(tier: PricingTier, studio: Studio): string {
  const mb = studio.mindbody;
  if (tier.group === "intro") return mb.introOfferUrl;
  if (tier.group === "pack") return mb.classPacksUrl;
  const id = tier.contractIds?.[studio.slug];
  return id ? mindbodyContractUrl(mb.studioId, id) : mb.contractsUrl;
}

/* ------------------------------------------------------------------ */
/* Classes: the class families, as named on the schedule ("Lift | Total") */
/* ------------------------------------------------------------------ */

export type ClassFormat = {
  slug: string;
  name: string;
  tagline: string;
  /** Variants as they appear on the schedule */
  variants: string[];
  /** Photo under /public; omitted = tonal block */
  image?: string;
  /** Studio the photo was taken at, when verified (named in alt text) */
  imageStudio?: StudioSlug;
  /** Alt text override, for a photo that shows the studio rather than this exact class */
  imageAlt?: string;
  /** Recommended first class for beginners */
  beginner?: boolean;
  availableAt: StudioSlug[];
};

export const CLASS_FORMATS: ClassFormat[] = [
  {
    slug: "balanced",
    name: "Balanced",
    tagline: "Your reformer class, refined. Precision, breath and control.",
    variants: ["Foundation"],
    image: "/images/shoot/balanced-hands-on.jpg",
    imageStudio: "cecil-hills", // October 2026 shoot, Cecil Hills (confirmed 18 Dec)
    beginner: true,
    availableAt: ["cecil-hills", "kings-park"],
  },
  {
    slug: "dynamic",
    name: "Dynamic",
    tagline: "Reformer meets cardio on the jumpboard.",
    variants: ["Jumpboard Cardio"],
    // TODO(owner): swap for a jumpboard shot when one exists
    image: "/images/shoot/dynamic-kneeling-class.jpg",
    imageStudio: "cecil-hills", // October 2026 shoot, Cecil Hills (confirmed 18 Dec)
    availableAt: ["cecil-hills", "kings-park"],
  },
  {
    slug: "ignite",
    name: "Ignite",
    tagline: "High-intensity reformer, done properly.",
    variants: ["Fired Up"],
    image: "/images/shoot/ignite-lunge-r.jpg",
    availableAt: ["cecil-hills", "kings-park"],
  },
  {
    slug: "lift",
    name: "Lift",
    tagline: "Strength where it counts: lower, upper or total body.",
    variants: ["Lower & Core", "Upper & Core", "Total"],
    image: "/images/shoot/lift-dumbbells.jpg",
    availableAt: ["cecil-hills", "kings-park"],
  },
  {
    slug: "recharge",
    name: "Recharge",
    tagline: "Slow down. Stretch, mobility and recovery.",
    variants: ["Deep Stretch"],
    image: "/images/shoot/recharge-strap-stretch.jpg",
    imageStudio: "cecil-hills", // October 2026 shoot, Cecil Hills (confirmed 18 Dec)
    availableAt: ["cecil-hills", "kings-park"],
  },
  {
    // Launched early December 2026 (owner, 18 Dec). TODO(owner): add a photo.
    slug: "flow",
    name: "Flow",
    tagline: "A blend of mat and reformer Pilates: controlled movement, strength, stability and core work for a full-body workout. All fitness levels.",
    variants: ["Mat x Reformer"],
    // Stand-in until a mat x reformer photo is shot: October 2026 shoot, Cecil Hills (as on /about)
    image: "/images/shoot/instructor-guiding.jpg",
    imageAlt: "Smiling instructor guiding a member through a kneeling reformer exercise at Reformd Pilates Cecil Hills",
    availableAt: ["cecil-hills", "kings-park"],
  },
];

/* ------------------------------------------------------------------ */
/* Navigation + social                                                 */
/* ------------------------------------------------------------------ */

export type NavLink = {
  label: string;
  href?: string;
  external?: boolean;
  children?: { label: string; href: string; external?: boolean }[];
};

/** Order follows live-site usage (Squarespace, 27 Aug - 25 Nov 2026): timetables 2,108 views, pricing 1,653, private sessions 104. */
export const NAV_LINKS: NavLink[] = [
  {
    label: "Studios",
    children: STUDIO_LIST.map((s) => ({ label: s.shortName, href: `/studios/${s.slug}` })),
  },
  { label: "Classes", href: "/classes" },
  // "/schedule" is swapped for the visitor's own studio timetable once known (components/layout/site-nav.tsx)
  { label: "Timetable", href: "/schedule" },
  { label: "Pricing", href: "/pricing" },
  { label: "Private sessions", href: "/private-sessions" },
];

/**
 * Google reviews widget (Repuso). Paste the embed code from
 * Repuso > Widgets > your widget > "Get code" between the backticks.
 * Empty = the site shows its own review cards instead.
 */
/**
 * Public ClassPass ratings, checked 17 Nov 2026 on each studio's ClassPass page.
 * Owner confirmed they're real. Re-check before launch and every few months.
 */
export const CLASSPASS_RATINGS: { studio: StudioSlug; rating: string; count: string; url: string }[] = [
  { studio: "cecil-hills", rating: "4.9", count: "1,000+", url: "https://classpass.com/studios/reformd-pilates-cecil-hills" },
  { studio: "kings-park", rating: "4.8", count: "500+", url: "https://classpass.com/studios/reformd-pilates--kings-park" },
];

export const REVIEWS_WIDGET_HTML = `<script src="https://business.repu.ai/widget/reviews.js" async></script>
<div data-repu-inline="42c91ec9f33ae8a4"></div>`;

/**
 * Ads run from Facebook Page 475593318971497 (checked 2 Nov 2026 in the Meta
 * ad account). The site links the Page's vanity URL, as the live site does
 * (switched 16 Dec 2026).
 */
export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/reformdpilatesstudio/",
  facebook: "https://www.facebook.com/reformdpilatesstudio",
  /** Owner-supplied 17 Nov 2026. */
  tiktok: "https://www.tiktok.com/@reformd.pilates",
};
