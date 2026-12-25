"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
/**
 * Never animate third-party embeds, forms or maps (they size themselves and must stay put),
 * or anything inside [data-no-reveal]: interactive parts whose className React rewrites
 * on every click would lose the reveal's is-in class and vanish.
 */
const SKIP = "iframe, form, .mindbody-widget, [data-repu-inline], [data-no-reveal]";
const MAX_STAGGER = 6;

/**
 * Desktop scroll reveal. Tags the blocks of every section below the hero with
 * [data-reveal] (rows of cards get a stagger), then reveals each one once as it
 * scrolls into view. Anything already on screen is shown straight away, so nothing
 * flickers. Styles live in app/motion.css. Renders nothing.
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    if (!mq.matches || !("IntersectionObserver" in window)) return;

    const targets: HTMLElement[] = [];
    const tag = (el: Element, i = 0) => {
      if (!(el instanceof HTMLElement) || el.closest(SKIP) || el.querySelector(SKIP)) return;
      el.setAttribute("data-reveal", "");
      if (i) el.style.setProperty("--reveal-i", String(Math.min(i, MAX_STAGGER)));
      targets.push(el);
    };

    const isRow = (el: Element) => /\bgrid\b|\bflex\b/.test(el.className) && el.children.length >= 3;
    const sections = Array.from(document.querySelectorAll("main > section")).slice(1);
    for (const section of sections) {
      const container = section.firstElementChild;
      if (!container) continue;
      for (const block of Array.from(container.children)) {
        if (isRow(block)) {
          Array.from(block.children).forEach((k, i) => tag(k, i));
        } else if (Array.from(block.children).some(isRow)) {
          // A heading + a row of cards (e.g. a pricing group): heading first, then the cards in turn
          for (const child of Array.from(block.children)) {
            if (isRow(child)) Array.from(child.children).forEach((k, i) => tag(k, i + 1));
            else tag(child);
          }
        } else {
          tag(block);
        }
      }
    }

    // Show what is already on screen without animating it, then switch motion on.
    const fold = window.innerHeight;
    for (const el of targets) {
      if (el.getBoundingClientRect().top < fold) el.classList.add("is-in");
    }
    document.documentElement.classList.add("motion");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    targets.filter((el) => !el.classList.contains("is-in")).forEach((el) => io.observe(el));

    // Resizing below desktop: show everything and stop.
    const off = () => {
      if (mq.matches) return;
      targets.forEach((el) => el.classList.add("is-in"));
      io.disconnect();
    };
    mq.addEventListener("change", off);

    return () => {
      io.disconnect();
      mq.removeEventListener("change", off);
      document.documentElement.classList.remove("motion");
      for (const el of targets) {
        el.removeAttribute("data-reveal");
        el.classList.remove("is-in");
        el.style.removeProperty("--reveal-i");
      }
    };
  }, [pathname]);

  return null;
}
