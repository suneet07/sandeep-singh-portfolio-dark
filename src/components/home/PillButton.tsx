"use client";

// -----------------------------------------------------------------------------
// Pill button — sirf text, koi arrow nahi (client ko buttons pe arrows pasand nahi).
// - Magnetic: the whole pill leans a few px toward the cursor (GSAP quickTo).
// - Press: scales down slightly.
// Works for internal links (next/link) and external ones (new tab).
// -----------------------------------------------------------------------------

import { gsap } from "gsap";
import Link from "next/link";
import { useEffect, useRef } from "react";

type PillButtonProps = {
  href: string;
  children: React.ReactNode;
  tone?: "yellow" | "dark" | "light" | "ghost";
  className?: string;
};

// Pill classes for each colour version
const TONES = {
  yellow: "bg-[#f5c400] text-[#0b0a08]",
  dark: "bg-[#0b0a08] text-[#f4f1ea]",
  light: "bg-[#f4f1ea] text-[#0b0a08]",
  ghost: "bg-white/[0.06] text-white ring-1 ring-white/15",
} as const;

export default function PillButton({ href, children, tone = "yellow", className = "" }: PillButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  // Magnetic hover (mouse only, skipped for reduced motion)
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return;

    const moveX = gsap.quickTo(element, "x", { duration: 0.6, ease: "elastic.out(1, 0.5)" });
    const moveY = gsap.quickTo(element, "y", { duration: 0.6, ease: "elastic.out(1, 0.5)" });

    function onMove(event: PointerEvent) {
      const rect = element!.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      moveX(dx * 0.18);
      moveY(dy * 0.3);
    }
    function onLeave() {
      moveX(0);
      moveY(0);
    }
    element.addEventListener("pointermove", onMove);
    element.addEventListener("pointerleave", onLeave);
    return () => {
      element.removeEventListener("pointermove", onMove);
      element.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const pill = TONES[tone];
  const classes = `group inline-flex h-[3.25rem] items-center justify-center rounded-full px-7 text-[14px] font-medium tracking-[-0.01em] transition-[transform,background-color] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5c400] ${pill} ${className}`;
  const external = href.startsWith("http") || href.startsWith("mailto:");

  const inner = children;

  return external ? (
    <a ref={ref} href={href} target="_blank" rel="noopener noreferrer" className={classes}>
      {inner}
    </a>
  ) : (
    <Link ref={ref} href={href} className={classes}>
      {inner}
    </Link>
  );
}
