"use client";

// -----------------------------------------------------------------------------
// Site-wide smooth scrolling with Lenis, wired into GSAP.
// - Lenis eases the native scroll (mouse wheel / trackpad) so the whole site
//   glides instead of jumping in steps.
// - Lenis is driven by GSAP's ticker, and every Lenis scroll updates
//   ScrollTrigger, so all scroll animations stay perfectly in sync.
// - Turned off for people who ask their OS to reduce motion.
// - On page change (Next.js navigation) it jumps back to the top instantly.
// Mounted once in app/layout.tsx.
// -----------------------------------------------------------------------------

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export default function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.15, // seconds for a wheel "step" to settle
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo-out feel
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    // Keep ScrollTrigger in sync with Lenis' scroll position
    lenis.on("scroll", ScrollTrigger.update);

    // Drive Lenis from GSAP's ticker (GSAP gives seconds, Lenis wants ms)
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0); // avoid jumps after a slow frame

    // "Back to top" (Footer) fires this event; Lenis glides up to the top
    const toTop = () => lenis.scrollTo(0, { duration: 1.6 });
    window.addEventListener("app:scroll-top", toTop);

    return () => {
      window.removeEventListener("app:scroll-top", toTop);
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // New page: start at the top straight away
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}
