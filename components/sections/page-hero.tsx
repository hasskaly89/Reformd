import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  /** Tighter on mobile, for task pages (pricing, schedule) where the answer must sit on the first screen */
  compact?: boolean;
};

export function PageHero({ eyebrow, title, lede, compact }: PageHeroProps) {
  return (
    <section className="bg-gradient-to-b from-cream to-cement-100/60">
      <div className={`container-tight ${compact ? "pb-7 pt-7 md:pb-14 md:pt-12" : "pb-14 pt-10 md:pb-20 md:pt-14"}`}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1
          className={`max-w-4xl text-balance sm:text-5xl md:text-6xl ${
            compact ? "mt-4 text-[1.875rem] min-[375px]:text-[2rem]" : "mt-5 text-[2.25rem]"
          }`}
        >
          {title}
        </h1>
        {lede && (
          <p className={`max-w-2xl text-lg leading-relaxed text-charcoal/75 ${compact ? "mt-3" : "mt-6"}`}>{lede}</p>
        )}
      </div>
    </section>
  );
}
