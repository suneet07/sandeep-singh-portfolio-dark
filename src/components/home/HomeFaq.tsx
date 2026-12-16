"use client";

// -----------------------------------------------------------------------------
// FAQ — split layout: heading + contact hint on the left (sticky on desktop),
// accordion on the right. One row open at a time; GSAP animates the height and
// the + turns into a −. First question starts open.
// -----------------------------------------------------------------------------

import { gsap } from "gsap";
import { useId, useRef, useState } from "react";
import { contactLinks, faqs } from "@/data/home";
import Accent from "./Accent";
import Eyebrow from "./Eyebrow";

export default function HomeFaq() {
  const [open, setOpen] = useState<number | null>(0);
  const panels = useRef<(HTMLDivElement | null)[]>([]);
  const baseId = useId();

  function toggle(index: number) {
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 0.6;
    const ease = "expo.inOut";
    if (open !== null && panels.current[open]) {
      gsap.to(panels.current[open], { height: 0, duration, ease });
    }
    if (open !== index && panels.current[index]) {
      gsap.fromTo(panels.current[index], { height: 0 }, { height: "auto", duration, ease });
      setOpen(index);
    } else {
      setOpen(null);
    }
  }

  return (
    <section aria-labelledby="faq-heading" className="border-t border-[#0b0a08]/10 px-4 py-12 sm:px-8 md:py-16">
      <div className="mx-auto grid w-full max-w-[2400px] gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        {/* ---- Left: heading ---- */}
        <div className="lg:sticky lg:top-[calc(var(--navbar-offset)+2rem)] lg:self-start">
          <Eyebrow index="04">FAQ</Eyebrow>
          <h2 id="faq-heading" data-reveal className="mt-6 text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.92] font-semibold tracking-[-0.055em]">
            <Accent text="Questions, *answered.*" />
          </h2>
          <p data-reveal className="mt-6 max-w-[22rem] text-[15px] leading-relaxed text-[#0b0a08]/65">
            Something else on your mind?{" "}
            <a href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="font-medium text-[#0b0a08] underline decoration-[#f5c400] decoration-2 underline-offset-4">
              Ask on WhatsApp
            </a>
            .
          </p>
        </div>

        {/* ---- Right: accordion ---- */}
        <ul data-reveal-stagger className="border-t border-[#0b0a08]/15">
          {faqs.map((faq, index) => {
            const isOpen = open === index;
            const panelId = `${baseId}-panel-${index}`;
            return (
              <li key={faq.q} className="border-b border-[#0b0a08]/15">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(index)}
                  className="group flex w-full items-center gap-6 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c400] md:py-5"
                >
                  <span className="text-[12px] text-[#0b0a08]/40 tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                  <span className="flex-1 text-[clamp(1.15rem,1.9vw,1.6rem)] leading-tight font-medium tracking-[-0.03em]">{faq.q}</span>
                  {/* + / − inside a round chip; chip turns yellow when open */}
                  <span
                    aria-hidden="true"
                    className={`relative grid size-10 shrink-0 place-items-center rounded-full transition-colors duration-500 ${isOpen ? "bg-[#f5c400]" : "bg-[#0b0a08]/[0.06] group-hover:bg-[#0b0a08]/10"}`}
                  >
                    <span className="absolute h-px w-3.5 bg-current" />
                    <span className={`absolute h-px w-3.5 bg-current transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${isOpen ? "" : "rotate-90"}`} />
                  </span>
                </button>
                <div
                  id={panelId}
                  ref={(element) => {
                    panels.current[index] = element;
                  }}
                  className="overflow-hidden"
                  style={{ height: index === 0 ? "auto" : 0 }}
                >
                  <p className="max-w-[38rem] pb-5 pl-[calc(12px*2+1.5rem)] text-[16px] leading-relaxed text-[#0b0a08]/70">{faq.a}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
