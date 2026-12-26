/** Photos of real classes the owner can compare in the full-screen hero (?img=). Focal points keep the person in frame. */
export const HERO_PHOTOS = {
  kneeling: { src: "/images/shoot/dynamic-kneeling-class.jpg", alt: "Member kneeling on a reformer pulling the straps in a Dynamic class", pos: "60% 30%" },
  dumbbells: { src: "/images/shoot/lift-dumbbells.jpg", alt: "Member lunging on a reformer with dumbbells in a Lift class", pos: "55% 40%" },
  strap: { src: "/images/shoot/recharge-strap-stretch.jpg", alt: "Member in a strap stretch on the reformer in a Recharge class", pos: "50% 30%" },
  coaching: { src: "/images/shoot/private-coaching.jpg", alt: "Instructor coaching a member through a reformer exercise", pos: "50% 45%" },
  laughing: { src: "/images/shoot/members-laughing.jpg", alt: "Members laughing together on the reformers at Reformd", pos: "50% 35%" },
} as const;
export type HeroPhoto = keyof typeof HERO_PHOTOS;
