"use client";

// -----------------------------------------------------------------------------
// ABOUT · 3. ON THE RECORD — a film strip of real photos
// Desktop: one screen. A row of tall photo frames (with film-strip holes above
// and below) slides sideways as you scroll down the page (GSAP scrub, no pin,
// so no empty screens). Each frame: photo, number, caption, note.
// Phones: the strip is a normal swipeable row (scroll-snap).
// -----------------------------------------------------------------------------

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { record } from "@/data/about";
import Accent from "../home/Accent";
import Eyebrow from "../home/Eyebrow";

// Row of little squares, like the holes on a film strip
function Holes() {
  return (
    <div aria-hidden="true" className="flex gap-3 overflow-hidden px-2 py-2">
      {Array.from({ length: 80 }).map((_, index) => (
        <span key={index} className="h-2.5 w-4 shrink-0 rounded-[3px] bg-[#0b0a08]" />
      ))}
    </div>
  );
}

export default function AboutRecord() {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = ref.current;
    const track = trackRef.current;
    if (!section || !track) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      // Slide the strip left by however much it is wider than the screen
      gsap.fromTo(
        track,
        { x: 0 },
        {
          x: () => -(track.scrollWidth - section.clientWidth) * 0.6,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true },
        },
      );
    });
    return () => media.revert();
  }, []);

  return (
    <section ref={ref} aria-labelledby="record-heading" className="overflow-hidden border-t border-white/10 py-12 md:py-16 lg:flex lg:h-[calc(100svh-var(--navbar-offset))] lg:min-h-[38rem] lg:flex-col lg:py-8">
      <div className="mx-auto flex w-full max-w-[2400px] flex-wrap items-end justify-between gap-4 px-4 sm:px-8">
        <div>
          <Eyebrow index="02" dark>
            On the record
          </Eyebrow>
          <h2 id="record-heading" data-reveal className="mt-3 text-[clamp(2.2rem,4.2vw,4.6rem)] leading-[0.95] font-semibold tracking-[-0.055em]">
            <Accent text="Awards, *memberships* and stages." accentClass="text-[#f5c400]" />
          </h2>
        </div>
        <p data-reveal className="max-w-[24rem] text-[15px] leading-relaxed text-white/55">
          Real moments from his Instagram, @ldmsandeep. Swipe or scroll to run the strip.
        </p>
      </div>

      {/* The strip: yellow film with holes top and bottom */}
      <div className="mt-6 bg-[#f5c400] lg:mt-6 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col">
        <Holes />
        <div className="overflow-x-auto [scrollbar-width:none] lg:min-h-0 lg:flex-1 lg:overflow-visible">
          <div ref={trackRef} className="flex h-full w-max snap-x snap-mandatory gap-2 px-2 lg:snap-none">
            {record.map((item, index) => (
              <figure key={item.src} className="relative h-[62vw] max-h-[26rem] w-[78vw] max-w-[24rem] shrink-0 snap-start overflow-hidden rounded-md bg-[#0b0a08] lg:h-full lg:max-h-none lg:w-[min(34vw,36rem)] lg:max-w-none">
                <Image src={item.src} alt={item.caption} fill sizes="(min-width: 1024px) 34vw, 78vw" className="object-cover" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-4 pt-16">
                  <span className="text-[11px] text-[#f5c400] tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                  <p className="mt-1 text-[clamp(1.1rem,1.5vw,1.6rem)] leading-tight font-semibold tracking-[-0.03em]">{item.caption}</p>
                  <p className="mt-1 text-[12px] tracking-[0.12em] text-white/60 uppercase">{item.note}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
        <Holes />
      </div>
    </section>
  );
}
