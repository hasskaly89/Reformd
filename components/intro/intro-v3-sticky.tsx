"use client";

import { useEffect, useState } from "react";

import { scrollToIntroV3Form } from "@/components/intro/intro-v3-scroll";

/** Mobile claim bar. Hidden while the hero form is on screen. */
export function IntroV3Sticky() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const form = document.getElementById("claim");
    if (!form) return;
    const observer = new IntersectionObserver(
      ([entry]) => setShow(!entry.isIntersecting),
      { threshold: 0.2 },
    );
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#503F35] p-3 lg:hidden">
      <button type="button" className="btn w-full bg-white text-[#503F35] hover:bg-[#BFB8A8]" onClick={scrollToIntroV3Form}>
        GET MY $49 INTRO PACK
      </button>
    </div>
  );
}
