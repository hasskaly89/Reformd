"use client";

import { useEffect, useState } from "react";

/** Mobile-only claim bar. Hidden until the hero CTA has scrolled away. */
export function IntroV2Sticky({ href }: { href: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#503F35] p-3 lg:hidden">
      <a href={href} className="btn w-full bg-white text-[#503F35] hover:bg-[#BFB8A8]">
        GET MY $49 INTRO PACK
      </a>
    </div>
  );
}
