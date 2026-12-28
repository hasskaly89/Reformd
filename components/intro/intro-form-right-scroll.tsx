"use client";

/** Scrolls to the nearest details form, matching the Point Dot in-page buttons. */
export function IntroFormRightScroll({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      className={`btn ${className}`}
      onClick={(e) => {
        const forms = Array.from(document.querySelectorAll<HTMLElement>("[data-intro-form]"));
        const from = e.currentTarget.getBoundingClientRect().top + window.scrollY;
        let nearest = forms[0];
        let distance = Number.POSITIVE_INFINITY;
        for (const form of forms) {
          const top = form.getBoundingClientRect().top + window.scrollY;
          const next = Math.abs(top - from);
          if (next < distance) {
            nearest = form;
            distance = next;
          }
        }
        nearest?.scrollIntoView({ behavior: "smooth", block: "start" });
        nearest?.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
      }}
    >
      GET MY $49 INTRO PACK
    </button>
  );
}
