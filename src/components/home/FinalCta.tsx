"use client";

// -----------------------------------------------------------------------------
// FINAL CALL TO ACTION (dark, right above the senior's footer)
// Giant three-line statement whose lines slide in from alternating sides as
// you scroll (GSAP scrub), a big round magnetic "Let's talk" button, and the
// direct contact options underneath.
// -----------------------------------------------------------------------------

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { contactLinks, finalCta } from "@/data/home";
import Accent from "./Accent";
import PillButton from "./PillButton";

export default function FinalCta() {
  const ref = useRef<HTMLElement>(null);
  const circleRef = useRef<HTMLAnchorElement>(null);

  useLayoutEffect(() => {
    const section = ref.current;
    const circle = circleRef.current;
    if (!section || !circle) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      // Lines slide in from alternating sides while the section scrolls into view
      section.querySelectorAll<HTMLElement>("[data-cta-line]").forEach((line, index) => {
        gsap.fromTo(
          line,
          { xPercent: index % 2 === 0 ? -18 : 18, opacity: 0.15 },
          {
            xPercent: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: { trigger: section, start: "top 85%", end: "top 20%", scrub: true },
          },
        );
      });
      // Round button grows in
      gsap.from(circle, { scale: 0, rotate: -90, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: circle, start: "top 90%", once: true } });
    });

    // Magnetic round button (mouse only)
    media.add("(prefers-reduced-motion: no-preference) and (hover: hover)", () => {
      const moveX = gsap.quickTo(circle, "x", { duration: 0.8, ease: "elastic.out(1, 0.4)" });
      const moveY = gsap.quickTo(circle, "y", { duration: 0.8, ease: "elastic.out(1, 0.4)" });
      const onMove = (event: PointerEvent) => {
        const rect = circle.getBoundingClientRect();
        moveX((event.clientX - rect.left - rect.width / 2) * 0.35);
        moveY((event.clientY - rect.top - rect.height / 2) * 0.35);
      };
      const onLeave = () => {
        moveX(0);
        moveY(0);
      };
      circle.addEventListener("pointermove", onMove);
      circle.addEventListener("pointerleave", onLeave);
      return () => {
        circle.removeEventListener("pointermove", onMove);
        circle.removeEventListener("pointerleave", onLeave);
      };
    });

    return () => media.revert();
  }, []);

  return (
    <section ref={ref} aria-labelledby="cta-heading" className="overflow-hidden bg-[#0b0a08] px-4 py-12 text-[#f4f1ea] sm:px-8 md:py-16">
      <div className="mx-auto w-full max-w-[2400px]">
        <h2 id="cta-heading" className="text-[clamp(3rem,10vw,10.5rem)] leading-[0.86] font-semibold tracking-[-0.065em]">
          <span data-cta-line className="block">
            {finalCta.lineOne}
          </span>
          <span data-cta-line className="block text-right">
            <Accent text={finalCta.lineTwo} accentClass="text-[#f5c400]" />
          </span>
          <span data-cta-line className="block">
            {finalCta.lineThree}
          </span>
        </h2>

        <div className="mt-8 flex flex-col gap-6 border-t border-white/10 pt-6 md:mt-10 md:flex-row md:items-center md:justify-between">
          {/* Contact options */}
          <div className="flex flex-wrap items-center gap-3">
            <PillButton href={contactLinks.whatsapp}>Chat on WhatsApp</PillButton>
            <PillButton href={`mailto:${contactLinks.email}`} tone="ghost">
              {contactLinks.email}
            </PillButton>
          </div>

          {/* Big round magnetic button */}
          <Link
            ref={circleRef}
            href="/contact"
            className="group grid size-32 shrink-0 md:size-36 place-items-center self-end rounded-full bg-[#f5c400] text-center text-[#0b0a08] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5c400] md:self-auto"
          >
            <span className="text-[15px] font-semibold tracking-[-0.02em]">
              Let&apos;s talk
              <span aria-hidden="true" className="mt-1 block text-2xl transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:rotate-45">
                ↗
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
