import { CLASSPASS_RATINGS, FIRST_VISIT, STUDIOS, type Studio, type StudioSlug } from "@/lib/constants";

export type IntroV2Photo = { src: string; alt: string };

export type IntroV2Content = {
  studio: Studio;
  hero: IntroV2Photo;
  strip: IntroV2Photo[];
  closer: IntroV2Photo;
  rating: { rating: string; count: string } | null;
};

const CECIL: IntroV2Content = {
  studio: STUDIOS["cecil-hills"],
  hero: {
    src: "/images/studios/cecil-hills-room.jpg",
    alt: "Inside the Reformd Pilates Cecil Hills reformer studio",
  },
  strip: [
    {
      src: "/images/shoot/balanced-hands-on.jpg",
      alt: "Instructor guiding a member through a reformer exercise at Reformd Pilates Cecil Hills",
    },
    {
      src: "/images/shoot/dynamic-kneeling-class.jpg",
      alt: "A reformer class in progress at Reformd Pilates Cecil Hills",
    },
    {
      src: "/images/shoot/recharge-strap-stretch.jpg",
      alt: "A member stretching on a reformer at Reformd Pilates Cecil Hills",
    },
  ],
  closer: {
    src: "/images/shoot/instructor-guiding.jpg",
    alt: "Smiling instructor guiding a member through a kneeling reformer exercise",
  },
  rating: CLASSPASS_RATINGS.find((r) => r.studio === "cecil-hills") ?? null,
};

const KINGS: IntroV2Content = {
  studio: STUDIOS["kings-park"],
  hero: {
    src: "/images/studios/kings-park-room.jpg",
    alt: "Inside the Reformd Pilates Kings Park reformer studio",
  },
  strip: [
    {
      src: "/images/shoot/community-group.jpg",
      alt: "Members together after a reformer class",
    },
    {
      src: "/images/shoot/ignite-lunge-r.jpg",
      alt: "A member in a lunge on a reformer",
    },
    {
      src: "/images/shoot/first-visit-welcome.jpg",
      alt: "Members checking in at the Reformd front desk",
    },
  ],
  closer: {
    src: "/images/shoot/members-laughing.jpg",
    alt: "Members laughing together in the studio lounge",
  },
  rating: CLASSPASS_RATINGS.find((r) => r.studio === "kings-park") ?? null,
};

export function introV2(slug: StudioSlug): IntroV2Content {
  return slug === "cecil-hills" ? CECIL : KINGS;
}

export const INTRO_V2_BENEFITS = [
  "Purpose-built studio environment",
  "Premium reformer equipment",
  "Highly experienced instructors",
  "Suitable for complete beginners and returning clients",
];

export function introV2Faqs(studio: Studio) {
  return [
    {
      q: "What’s included in the $49 intro pack?",
      a: "4 professionally instructed reformer Pilates sessions.",
    },
    {
      q: "Who is it for?",
      a: "New clients only. No lock-in.",
    },
    {
      q: `Where is Reformd ${studio.shortName}?`,
      a: `${studio.address}, ${studio.suburb} ${studio.state} ${studio.postcode}. Grip socks are required. Classes run ${FIRST_VISIT.classMinutes} minutes.`,
    },
  ];
}
