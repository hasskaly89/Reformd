"use client";

/** Sends repeated claim buttons back to the hero form. */
export function scrollToIntroV3Form() {
  const form = document.getElementById("claim");
  form?.scrollIntoView({ behavior: "smooth", block: "center" });
  form?.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
}

export function IntroV3Scroll({ className = "" }: { className?: string }) {
  return (
    <button type="button" className={`btn w-full sm:w-auto ${className}`} onClick={scrollToIntroV3Form}>
      GET MY $49 INTRO PACK
    </button>
  );
}
