import {
  CRECHE,
  FIRST_VISIT,
  PRICING_TIERS,
  STUDIOS,
  type Studio,
  type StudioSlug,
} from "@/lib/constants";

/**
 * Copy and reviews for the Meta intro landing pages.
 * Reviews are copied verbatim from the saved WordPress pages (28 Dec 2026).
 * Both saved pages carried the same seven reviews; they are reused as written.
 */

export const INTRO_OFFER = PRICING_TIERS.find((t) => t.group === "intro")!;

export const INTRO_REVIEWS: { name: string; quote: string }[] = [
  {
    name: "Ms Attanayake",
    quote:
      "Stunning studio, engaging and motivating instructors, crèche for the mothers/ fathers that need some “me” time, I always look forward to each class, they’re always raising the bar!",
  },
  {
    name: "Gracie",
    quote:
      "I had the pleasure of attending classes held by Laura, Selina, Jodie, and Lauren. The instructors are very welcoming, and help you where needed. The studio is very aesthetic, clean, and such a wonderful atmosphere. I’d recommend to anyone and I will definitely be coming back.",
  },
  {
    name: "Zuhal Akdeniz",
    quote:
      "I can't say enough good things about Reformd Pilates. The energy of the studio and the instructors are just amazing, and the variety of classes they offer is incredible. They've got reformer sessions, stretch classes, intense workouts and sculpt classes. It’s so good I had my mum join! She noticed a huge difference in her joint and overall body pain. She’s feeling stronger, more flexible, and more confident in her movement. Love this place!",
  },
  {
    name: "Helen Asmaro",
    quote:
      "Absolutely love Reformd Pilates! The studio is stunning, the vibe is always welcoming, and the instructors are so knowledgeable and encouraging. Every class challenges me in the best way and leaves me feeling stronger, more flexible, and refreshed. I’ve noticed such a difference in my body and mindset since starting here. Highly recommend to anyone looking to fall in love with movement again!",
  },
  {
    name: "Alyssa Cimino",
    quote:
      "The classes at Reformd are well-structured, balanced and have lots of variety. All instructors are very knowledgable and super helpful - personally love attending Selina’s classes! The studio is also stunning - highly recommend Reformd.",
  },
  {
    name: "Milica Elhage",
    quote:
      "Absolutely love REFORMD Pilates Studio. All the instructors are knowledgeable especially Lauren and the studio is stunning. The instructors explain everything and make help you make adjustments when needed.",
  },
  {
    name: "Monica Li",
    quote:
      "Best pilates studio ive been to! The trainers are experienced, very knowledgeable and helpful. The vibes are great and range of class times available to suit everyone’s busy schedule. I have tried other pilates studios and find myself always coming back to Reformd!",
  },
];

export function introPath(slug: StudioSlug) {
  return `/intro/${slug}`;
}

export function introThankYouPath(slug: StudioSlug) {
  return `/intro/${slug}/thank-you`;
}

export function isStudioSlug(value: string): value is StudioSlug {
  return value === "cecil-hills" || value === "kings-park";
}

export function introStudio(slug: string): Studio | null {
  return isStudioSlug(slug) ? STUDIOS[slug] : null;
}

/** What's included, from the current WordPress intro pages, with the studio name filled in. */
export function introIncludes(studio: Studio): string[] {
  return [
    "4 professionally instructed reformer Pilates sessions",
    "Small, supportive classes with individual guidance",
    "Personal reformer setup and injury-aware instruction",
    "Suitable for complete beginners and returning clients",
    `Access to our purpose-built ${studio.shortName} studio`,
  ];
}

export function introFirstVisitFacts(): { title: string; body: string }[] {
  return [
    {
      title: "Start with Balanced",
      body: "Our foundation class. Precision, breath and control, at your pace.",
    },
    {
      title: `Arrive ${FIRST_VISIT.arriveEarlyMinutes} minutes early`,
      body: `Time to check in and get settled. After your first class, ${FIRST_VISIT.returningArriveMinutes} minutes is enough.`,
    },
    {
      title: `${FIRST_VISIT.classMinutes}-minute classes`,
      body: "Full-body reformer work, from warm-up to the final stretch.",
    },
    {
      title: "Grip socks required",
      body: `${FIRST_VISIT.forSale} are for sale at the front desk.`,
    },
  ];
}

export function introStudioFacts(studio: Studio): string[] {
  const creche = studio.facilities.find((f) => /creche/i.test(f));
  const parking = studio.facilities.find((f) => /parking/i.test(f));
  return [
    `${studio.address}, ${studio.suburb} ${studio.state} ${studio.postcode}`,
    creche
      ? `Creche ${CRECHE.days}, ${CRECHE.times.join(" and ")}. ${CRECHE.price} a session, or free with ${CRECHE.freeWith}.`
      : null,
    parking ?? null,
    "Showers and change rooms",
  ].filter(Boolean) as string[];
}

/** Hero photo: Cecil Hills class photo is location-verified; Kings Park uses the studio room. */
export function introHeroImage(studio: Studio): { src: string; alt: string } {
  if (studio.slug === "cecil-hills") {
    return {
      src: "/images/shoot/balanced-hands-on.jpg",
      alt: "Instructor guiding a member through a reformer exercise at Reformd Pilates Cecil Hills",
    };
  }
  return {
    src: studio.image,
    alt: `Inside the Reformd Pilates ${studio.suburb} reformer studio`,
  };
}
