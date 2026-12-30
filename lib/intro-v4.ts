import { INTRO_REVIEWS, introIncludes } from "@/lib/intro-landings";
import { STUDIOS, type Studio, type StudioSlug } from "@/lib/constants";

export type IntroV4Photo = { src: string; alt: string };

export type IntroV4Content = {
  studio: Studio;
  hero: IntroV4Photo;
  luxury: IntroV4Photo;
  levels: IntroV4Photo;
  included: IntroV4Photo;
  trusted: IntroV4Photo;
  closing: IntroV4Photo[];
  includes: string[];
  reviews: { name: string; quote: string }[];
};

/** Same class photo as the live Point Dot hero on chintro and kpintro. */
const CLASS_HERO: IntroV4Photo = {
  src: "/images/intro/class-in-session.jpg",
  alt: "Members in a reformer Pilates class",
};

/** Same equipment photo as the live Point Dot luxury section. */
const LUXURY: IntroV4Photo = {
  src: "/images/intro/luxury-equipment.jpg",
  alt: "Premium reformer equipment with a ring, light weights and straps",
};

/** Same session photo as the live Point Dot intro-pack section. */
const INCLUDED: IntroV4Photo = {
  src: "/images/intro/intro-session.jpg",
  alt: "A member in a reformer Pilates session",
};

/** Same team photo as the live Point Dot trusted section. */
const TEAM: IntroV4Photo = {
  src: "/images/intro/reformd-team.jpg",
  alt: "The Reformd team together in the studio",
};

/**
 * Closing photos from the live Point Dot slider.
 * The studio room is the first slide on chintro and kpintro.
 * The coached class is the next real photo on that slider.
 * The illustrated creche slide is left out: it is not a real studio photo.
 */
const CLOSING: IntroV4Photo[] = [
  {
    src: "/images/intro/studio-reformers.jpg",
    alt: "Reformers set out in the studio",
  },
  {
    src: "/images/intro/class-coached.jpg",
    alt: "An instructor coaching members through a reformer class",
  },
];

const CECIL: IntroV4Content = {
  studio: STUDIOS["cecil-hills"],
  hero: CLASS_HERO,
  luxury: LUXURY,
  levels: {
    src: "/images/shoot/balanced-hands-on.jpg",
    alt: "Instructor guiding a member through a reformer exercise at Reformd Pilates Cecil Hills",
  },
  included: INCLUDED,
  trusted: TEAM,
  closing: CLOSING,
  includes: introIncludes(STUDIOS["cecil-hills"]),
  reviews: INTRO_REVIEWS,
};

const KINGS: IntroV4Content = {
  studio: STUDIOS["kings-park"],
  hero: CLASS_HERO,
  luxury: LUXURY,
  levels: {
    src: "/images/intro/class-coached.jpg",
    alt: "An instructor coaching members through a reformer class",
  },
  included: INCLUDED,
  trusted: TEAM,
  closing: [
    {
      src: "/images/studios/kings-park-room.jpg",
      alt: "Inside the Reformd Pilates Kings Park reformer studio",
    },
    {
      src: "/images/intro/class-coached.jpg",
      alt: "An instructor coaching members through a reformer class",
    },
  ],
  includes: introIncludes(STUDIOS["kings-park"]),
  reviews: INTRO_REVIEWS,
};

export function introV4(slug: StudioSlug): IntroV4Content {
  return slug === "cecil-hills" ? CECIL : KINGS;
}

export const INTRO_V4_LUXURY_POINTS = [
  "Purpose-built studio environment",
  "Premium reformer equipment",
  "Highly experienced instructors",
];
