"use client";

// -----------------------------------------------------------------------------
// Pill button with a "button-in-button" arrow chip.
// - Magnetic: the whole pill leans a few px toward the cursor (GSAP quickTo),
//   and the inner arrow chip leans a little more, giving it depth.
// - Press: scales down slightly. Arrow turns 45° on hover.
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

// [pill classes, chip classes] for each colour version
const TONES = {
  yellow: ["bg-[#f5c400] text-[#0b0a08]", "bg-[#0b0a08] text-[#f5c400]"],
  dark: ["bg-[#0b0a08] text-[#f4f1ea]", "bg-[#f5c400] text-[#0b0a08]"],
  light: ["bg-[#f4f1ea] text-[#0b0a08]", "bg-[#0b0a08] text-[#f4f1ea]"],
  ghost: ["bg-white/[0.06] text-white ring-1 ring-white/15", "bg-white/10 text-white"],
} as const;

export default function PillButton({ href, children, tone = "yellow", className = "" }: PillButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const chipRef = useRef<HTMLSpanElement>(null);

  // Magnetic hover (mouse only, skipped for reduced motion)
  useEffect(() => {
    const element = ref.current;
    const chip = chipRef.current;
    if (!element || !chip) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return;

    const moveX = gsap.quickTo(element, "x", { duration: 0.6, ease: "elastic.out(1, 0.5)" });
    const moveY = gsap.quickTo(element, "y", { duration: 0.6, ease: "elastic.out(1, 0.5)" });
    const chipX = gsap.quickTo(chip, "x", { duration: 0.6, ease: "elastic.out(1, 0.5)" });
    const chipY = gsap.quickTo(chip, "y", { duration: 0.6, ease: "elastic.out(1, 0.5)" });

    function onMove(event: PointerEvent) {
      const rect = element!.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      moveX(dx * 0.18);
      moveY(dy * 0.3);
      chipX(dx * 0.08);
      chipY(dy * 0.12);
    }
    function onLeave() {
      moveX(0);
      moveY(0);
      chipX(0);
      chipY(0);
    }
    element.addEventListener("pointermove", onMove);
    element.addEventListener("pointerleave", onLeave);
    return () => {
      element.removeEventListener("pointermove", onMove);
      element.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const [pill, chip] = TONES[tone];
  const classes = `group inline-flex h-[3.25rem] items-center gap-4 rounded-full pr-1.5 pl-6 text-[14px] font-medium tracking-[-0.01em] transition-[transform,background-color] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5c400] ${pill} ${className}`;
  const external = href.startsWith("http") || href.startsWith("mailto:");

  const inner = (
    <>
      {children}
      <span ref={chipRef} aria-hidden="true" className={`grid size-10 place-items-center rounded-full ${chip}`}>
        <svg
          viewBox="0 0 16 16"
          className="size-3.5 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:rotate-45"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M4.5 11.5l7-7M5.5 4.5h6v6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </>
  );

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
