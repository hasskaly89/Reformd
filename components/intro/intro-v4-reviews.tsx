"use client";

import { useState } from "react";

export function IntroV4Reviews({ reviews }: { reviews: { name: string; quote: string }[] }) {
  const [index, setIndex] = useState(0);
  const review = reviews[index];

  function step(delta: number) {
    setIndex((current) => (current + delta + reviews.length) % reviews.length);
  }

  return (
    <div>
      <blockquote>
        <p className="font-display text-xl uppercase leading-snug text-[#503F35] sm:text-2xl lg:text-[1.75rem]">
          “{review.quote}”
        </p>
        <footer className="mt-4 text-sm font-medium text-[#503F35]">{review.name}</footer>
      </blockquote>
      <div className="mt-6 flex items-center justify-between gap-3">
        <p className="text-sm text-[#503F35]/70">
          {index + 1} / {reviews.length}
        </p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#503F35] text-[#503F35]"
            aria-label="Previous review"
            onClick={() => step(-1)}
          >
            ←
          </button>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#503F35] text-[#503F35]"
            aria-label="Next review"
            onClick={() => step(1)}
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
