"use client";

// -----------------------------------------------------------------------------
// ABOUT · 2. STORY
// Left: three real photos stacked like prints on a desk (slight rotations; they
// fan out a little more as you scroll). Right: his story in big type; each word
// goes from dim to bright as you scroll through (GSAP scrub). Below it, the two
// companies as logo chips linking to their sites.
// Desktop: one screen. Phones: photos above, text below, no scrub.
// -----------------------------------------------------------------------------

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { story } from "@/data/about";
import Eyebrow from "../home/Eyebrow";

// The three prints: photo, rotation, position (desktop only, hence lg:)
const PRINTS = [
  { src: "/gallery/aciia-summit.webp", alt: "Sandeep Singh at the ACIIA and IIA India summit", rot: -7, cls: "lg:left-0 lg:top-[6%] lg:w-[58%]" },
  { src: "/gallery/ldm-campus.webp", alt: "Sandeep Singh beside a Lets Digital Marketing standee", rot: 5, cls: "lg:right-[2%] lg:top-0 lg:w-[50%]" },
  { src: "/gallery/iia-delhi.webp", alt: "Sandeep Singh at an Institute of Internal Auditors event in Delhi", rot: -2, cls: "lg:left-[24%] lg:bottom-0 lg:w-[46%]" },
];

// Story split into words once. A *phrase* can span several words, so we track
// whether we are inside one while walking through.
const WORDS = (() => {
  let inside = false;
  return story.split(" ").map((raw) => {
    const starts = raw.startsWith("*");
    const ends = raw.replace(/[.,:]$/, "").endsWith("*");
    const accent = inside || starts;
    if (starts && !ends) inside = true;
    if (ends) inside = false;
    return { text: raw.replaceAll("*", ""), accent };
  });
})();

export default function AboutStory() {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = ref.current;
    if (!section) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      // Words light up one after another while the section crosses the screen
      gsap.fromTo(
        section.querySelectorAll("[data-word]"),
        { opacity: 0.16 },
        { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: section, start: "top 70%", end: "center 40%", scrub: true } },
      );
      // Prints fan out a little
      section.querySelectorAll<HTMLElement>("[data-print]").forEach((print, index) => {
        gsap.to(print, {
          rotate: Number(print.dataset.rot) * 1.6,
          y: (index - 1) * -24,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    });
    return () => media.revert();
  }, []);

  return (
    <section ref={ref} aria-labelledby="story-heading" className="border-t border-white/10 px-4 py-12 sm:px-8 md:py-16 lg:flex lg:h-[calc(100svh-var(--navbar-offset))] lg:min-h-[38rem] lg:items-center lg:py-8">
      <div className="mx-auto grid w-full max-w-[2400px] gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
        {/* ---- Left: prints ---- */}
        <div className="relative grid grid-cols-3 gap-2 lg:block lg:h-[calc(100svh-var(--navbar-offset)-6rem)] lg:max-h-[46rem]">
          {PRINTS.map((print) => (
            <figure
              key={print.src}
              data-print
              data-rot={print.rot}
              style={{ rotate: `${print.rot}deg` }}
              className={`relative aspect-[3/4] overflow-hidden rounded-xl bg-white p-1.5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)] max-lg:!rotate-0 lg:absolute lg:aspect-[4/5] lg:p-2.5 ${print.cls}`}
            >
              <div className="relative h-full w-full overflow-hidden rounded-lg">
                <Image src={print.src} alt={print.alt} fill sizes="(min-width: 1024px) 25vw, 33vw" className="object-cover" />
              </div>
            </figure>
          ))}
        </div>

        {/* ---- Right: story ---- */}
        <div>
          <Eyebrow index="01" dark>
            The story
          </Eyebrow>
          <h2 id="story-heading" className="sr-only">
            The story
          </h2>
          <p className="mt-5 text-[clamp(1.5rem,2.5vw,3rem)] leading-[1.15] font-medium tracking-[-0.035em]">
            {WORDS.map((word, index) => (
              <span key={index} data-word className={word.accent ? "text-[#f5c400]" : ""}>
                {word.text}{" "}
              </span>
            ))}
          </p>

          {/* Two companies as logo chips */}
          <div data-reveal className="mt-8 flex flex-wrap gap-3">
            <a
              href="https://www.letsdigitalmarketing.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl bg-white py-3 pr-5 pl-4 text-[#0b0a08] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1"
            >
              <Image src="/ldm-logo.webp" alt="Lets Digital Marketing" width={420} height={217} className="h-10 w-auto" />
              <span className="text-[13px] font-medium">The agency ↗</span>
            </a>
            <a
              href="https://www.fusionviral.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl bg-white py-3 pr-5 pl-4 text-[#0b0a08] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1"
            >
              <Image src="/fusionviral-logo.webp" alt="Fusion Viral" width={1619} height={248} className="h-6 w-auto" />
              <span className="text-[13px] font-medium">The studio ↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
