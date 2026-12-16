"use client";

// -----------------------------------------------------------------------------
// SERVICES — "six panels" accordion instead of a long list.
//
// Desktop (lg+): the six services sit side by side as tall panels that fill the
// full width. One panel is open at a time (yellow, shows text + tags); the
// others are slim dark strips with the number and the title running upwards.
// Hovering, focusing or clicking a strip opens it. The open panel's width
// change is a CSS flex-grow transition; GSAP fades the panel's text in.
//
// Phones / tablets: the same six items stack as rows; the open one expands
// downwards. Tap to open.
//
// Photos: every panel has a stock photo (data/home.ts). Closed strips show it
// darkened behind the title; the open panel shows it in its right half while
// the text sits on yellow on the left, so the text always stays readable.
//
// Dense on purpose: one compact header row, no empty margins (client brief).
// -----------------------------------------------------------------------------

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Image from "next/image";
import { services } from "@/data/home";
import Accent from "./Accent";
import Eyebrow from "./Eyebrow";

// Shared easing (fast start, long soft landing)
const EASE = "ease-[cubic-bezier(0.32,0.72,0,1)]";

export default function ServicesIndex() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);

  // Each time a panel opens, its content slides up and fades in.
  useEffect(() => {
    const panel = listRef.current?.querySelector<HTMLElement>(`[data-panel="${active}"]`);
    const items = panel?.querySelectorAll("[data-panel-in]");
    if (!items?.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tween = gsap.fromTo(
      items,
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.06, ease: "power3.out", delay: 0.15 },
    );
    return () => {
      tween.kill();
    };
  }, [active]);

  return (
    <section aria-labelledby="services-heading" className="px-4 py-12 sm:px-8 md:py-16 lg:flex lg:h-[calc(100svh-var(--navbar-offset))] lg:min-h-[34rem] lg:flex-col lg:py-8">
      {/* Desktop: one screen tall; the panels take whatever height is left under the header */}
      <div className="mx-auto w-full max-w-[2400px] lg:flex lg:min-h-0 lg:flex-1 lg:flex-col">
        {/* ---- Header: one row, heading left, intro right ---- */}
        <div className="grid gap-4 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <Eyebrow index="01">What I do</Eyebrow>
            <h2
              id="services-heading"
              data-reveal
              className="mt-3 text-[clamp(2.4rem,4.6vw,4.8rem)] leading-[0.95] font-semibold tracking-[-0.055em]"
            >
              <Accent text="Six ways to *move* a brand forward." />
            </h2>
          </div>
          <p data-reveal className="max-w-[30rem] text-[16px] leading-relaxed text-[#0b0a08]/65 md:justify-self-end">
            One team for the whole journey, from the first plan to the final frame. Pick one, or let them work together.
          </p>
        </div>

        {/* ---- The six panels ---- */}
        <ol
          ref={listRef}
          data-reveal-stagger
          className="mt-6 flex flex-col gap-2 lg:min-h-0 lg:flex-1 lg:flex-row"
        >
          {services.map((service, index) => {
            const open = index === active;
            const number = String(index + 1).padStart(2, "0");
            return (
              <li
                key={service.title}
                data-panel={index}
                // flex-grow does the opening on desktop; min-w keeps closed strips readable
                className={`group relative overflow-hidden rounded-[1.25rem] transition-[flex-grow,background-color,color] duration-700 ${EASE} lg:min-w-[4.5rem] ${
                  open
                    ? "bg-[#f5c400] text-[#0b0a08] lg:grow-[6]"
                    : "bg-[#0b0a08] text-[#f4f1ea] hover:bg-[#1c1a16] lg:grow"
                }`}
                onMouseEnter={() => {
                  // Hover opens only on devices with a real mouse
                  if (window.matchMedia("(hover: hover)").matches) setActive(index);
                }}
              >
                {/* Closed strip: photo behind, heavy dark tint so the white title reads */}
                <div aria-hidden="true" className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${EASE} ${open ? "opacity-0" : "opacity-100"} hidden lg:block`}>
                  <Image src={service.image} alt="" fill sizes="12vw" className="object-cover grayscale" />
                  <div className="absolute inset-0 bg-[#0b0a08]/75 transition-colors duration-500 group-hover:bg-[#0b0a08]/55" />
                </div>

                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`service-${index}`}
                  onClick={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  className="flex w-full items-center gap-4 px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#f5c400] lg:absolute lg:inset-0 lg:flex-col lg:items-start lg:justify-between lg:p-5"
                >
                  <span className={`text-[13px] font-medium tabular-nums ${open ? "text-[#0b0a08]/60" : "text-[#f5c400]"}`}>
                    {number}
                  </span>

                  {/* Title: in the row on phones; on desktop closed strips show it running bottom-to-top */}
                  <span
                    className={`text-[clamp(1.4rem,2vw,2rem)] leading-none font-semibold tracking-[-0.04em] whitespace-nowrap lg:[writing-mode:vertical-rl] lg:rotate-180 ${
                      open ? "lg:hidden" : ""
                    }`}
                  >
                    {service.title}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`ml-auto grid size-9 shrink-0 place-items-center rounded-full transition-transform duration-700 ${EASE} lg:hidden ${
                      open ? "rotate-45 bg-[#0b0a08] text-[#f5c400]" : "bg-white/10"
                    }`}
                  >
                    +
                  </span>
                </button>

                {/* Open content */}
                <div
                  id={`service-${index}`}
                  hidden={!open}
                  className="px-5 pb-5 lg:pointer-events-none lg:absolute lg:inset-0 lg:flex lg:flex-col lg:justify-end lg:p-7"
                >
                  {/* Photo: mobile = strip above the text, desktop = right half of the panel */}
                  <figure
                    data-panel-in
                    className="relative mb-4 h-44 overflow-hidden rounded-[0.9rem] sm:h-56 lg:absolute lg:inset-y-3 lg:right-3 lg:mb-0 lg:h-auto lg:w-[46%]"
                  >
                    <Image src={service.image} alt={service.alt} fill sizes="(min-width: 1024px) 34vw, 100vw" className="object-cover" />
                    <figcaption className="absolute right-2 bottom-2 rounded-full bg-black/50 px-2.5 py-1 text-[10px] text-white/80 backdrop-blur-sm">
                      Photo: {service.credit} / Unsplash
                    </figcaption>
                  </figure>

                  <div className="lg:pointer-events-auto lg:max-w-[50%]">
                    {/* Huge outlined number sits top-right of the text half (photo is on the right) */}
                    <span
                      aria-hidden="true"
                      data-panel-in
                      className="pointer-events-none absolute top-3 right-[calc(46%+1.75rem)] hidden text-[clamp(7rem,12vw,13rem)] leading-[0.8] font-semibold tracking-[-0.07em] text-transparent [-webkit-text-stroke:1.5px_#0b0a08] lg:block"
                    >
                      {number}
                    </span>
                    <h3
                      data-panel-in
                      className="hidden text-[clamp(2.4rem,4.4vw,4.6rem)] leading-[0.95] font-semibold tracking-[-0.055em] lg:block"
                    >
                      {service.title}
                    </h3>
                    <p data-panel-in className="max-w-[30rem] text-[16px] leading-relaxed text-[#0b0a08]/80 lg:mt-3">
                      {service.text}
                    </p>
                    <ul data-panel-in className="mt-4 flex flex-wrap gap-1.5">
                      {service.tags.map((tag) => (
                        <li key={tag} className="rounded-full px-3 py-1 text-[11px] font-medium tracking-[0.08em] uppercase ring-1 ring-[#0b0a08]/30">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
