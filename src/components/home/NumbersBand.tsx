"use client";

// -----------------------------------------------------------------------------
// NUMBERS — three huge counters separated by hairlines.
// GSAP counts each up from 0 when the band scrolls into view.
// ⚠ PLACEHOLDER numbers (see data/home.ts).
// -----------------------------------------------------------------------------

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";
import { stats } from "@/data/home";

export default function NumbersBand() {
  const ref = useRef<HTMLUListElement>(null);

  useLayoutEffect(() => {
    const list = ref.current;
    if (!list) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      list.querySelectorAll<HTMLElement>("[data-count]").forEach((element) => {
        const counter = { value: 0 };
        const target = Number(element.dataset.count);
        element.textContent = "0";
        gsap.to(counter, {
          value: target,
          duration: 2,
          ease: "expo.out",
          onUpdate: () => {
            element.textContent = Math.round(counter.value).toString();
          },
          scrollTrigger: { trigger: list, start: "top 85%", once: true },
        });
      });
    });
    return () => media.revert();
  }, []);

  return (
    <section aria-label="In numbers" className="px-4 pb-12 sm:px-8 md:pb-16">
      <ul
        ref={ref}
        data-reveal-stagger
        className="mx-auto grid w-full max-w-[2400px] border-y border-[#0b0a08]/15 md:grid-cols-3 md:divide-x md:divide-[#0b0a08]/15"
      >
        {stats.map((stat) => (
          <li key={stat.label} className="flex items-end justify-between gap-4 border-b border-[#0b0a08]/15 py-8 last:border-b-0 md:flex-col md:items-start md:border-b-0 md:px-8 md:py-8 md:first:pl-0">
            <p className="text-[clamp(4.5rem,9vw,8.5rem)] leading-[0.8] font-semibold tracking-[-0.07em] tabular-nums">
              <span data-count={stat.value}>{stat.value}</span>
              <span className="text-[#c49b00]">{stat.suffix}</span>
            </p>
            <p className="text-[11px] tracking-[0.16em] text-[#0b0a08]/60 uppercase">{stat.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
