"use client";

// -----------------------------------------------------------------------------
// Wraps the home page and adds the shared scroll entrances:
//   [data-reveal]          → fades up out of a slight blur as it enters
//   [data-reveal-stagger]  → its direct children do the same, one by one
// Same idea as app/about/ScrollReveals.tsx (senior's), extended for groups.
// Also adds the page-wide film grain (see home.css). Respects reduced motion.
// -----------------------------------------------------------------------------

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef, type ReactNode } from "react";

// `className` lets other pages (About, Contact) reuse it with their own colours.
export default function HomeReveals({ children, className = "bg-[#f4f1ea] text-[#0b0a08]" }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const main = root.current;
    if (!main) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const from = { autoAlpha: 0, y: 48, filter: "blur(8px)" };
      const to = { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 1.2, ease: "expo.out" };

      main.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(element, from, { ...to, scrollTrigger: { trigger: element, start: "top 90%", once: true } });
      });
      main.querySelectorAll<HTMLElement>("[data-reveal-stagger]").forEach((group) => {
        gsap.fromTo(group.children, from, {
          ...to,
          stagger: 0.09,
          scrollTrigger: { trigger: group, start: "top 85%", once: true },
        });
      });
    });

    return () => media.revert();
  }, []);

  return (
    <main ref={root} className={`home-grain flex-1 ${className}`}>
      {children}
    </main>
  );
}
