"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef, type ReactNode } from "react";

export default function ScrollReveals({ children }: { children: ReactNode }) {
  const main = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = main.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(root.querySelectorAll("[data-banner-reveal]"), {
        opacity: 0,
        y: 18,
        duration: 0.65,
        stagger: 0.1,
        ease: "power2.out",
      });

      root.querySelectorAll<HTMLElement>("[data-scroll-reveal]").forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          y: 24,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });
      });
    });

    return () => media.revert();
  }, []);

  return <main ref={main} className="flex-1">{children}</main>;
}
