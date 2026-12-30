"use client";

import Image from "next/image";
import { useState } from "react";

import type { IntroV4Photo } from "@/lib/intro-v4";

/** Closing photo slider. Same idea as the Point Dot closing card. */
export function IntroV4Closing({ photos }: { photos: IntroV4Photo[] }) {
  const [index, setIndex] = useState(0);
  const photo = photos[index];

  function step(delta: number) {
    setIndex((current) => (current + delta + photos.length) % photos.length);
  }

  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] sm:aspect-[2/1]">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(min-width: 1024px) 70vw, 100vw"
          className="object-cover"
        />
      </div>
      {photos.length > 1 && (
        <div className="mt-4 flex items-center justify-center gap-3">
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/40 text-white"
            aria-label="Previous photo"
            onClick={() => step(-1)}
          >
            ←
          </button>
          <p className="text-sm text-white/80">
            {index + 1} / {photos.length}
          </p>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/40 text-white"
            aria-label="Next photo"
            onClick={() => step(1)}
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}
