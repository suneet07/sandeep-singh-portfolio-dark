"use client";

// -----------------------------------------------------------------------------
// WHO I AM — editorial split.
// Left (desktop): studio portrait in a double-bezel frame, as tall as the screen allows
//   (CSS sticky) while the right column scrolls past.
// Right: a large paragraph whose words fill from grey to ink with the scroll
//   (GSAP scrub). *Starred* words are serif. Then his signature "writes" itself
//   (clip-path wipe, scrubbed) and a button to the About page.
// -----------------------------------------------------------------------------

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { whoIAm } from "@/data/home";
import studio from "../../../public/about-sandeep-portrait.png";
import Eyebrow from "./Eyebrow";
import PillButton from "./PillButton";

export default function WhoIAm() {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = ref.current;
    if (!section) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const paragraph = section.querySelector("[data-paragraph]");
      const signature = section.querySelector("[data-signature]");
      const studioImage = section.querySelector("[data-studio]");
      // Words: grey → ink, one after another, tied to the scrollbar
      gsap.fromTo(
        section.querySelectorAll("[data-word]"),
        { opacity: 0.18 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: paragraph, start: "top 80%", end: "bottom 50%", scrub: true },
        },
      );
      // Signature writes itself left → right
      gsap.fromTo(
        signature,
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          ease: "none",
          scrollTrigger: { trigger: signature, start: "top 90%", end: "top 55%", scrub: true },
        },
      );
      // Portrait inside its frame drifts slowly (parallax)
      gsap.fromTo(
        studioImage,
        { yPercent: -6 },
        { yPercent: 6, ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true } },
      );
    });

    return () => media.revert();
  }, []);

  return (
    <section ref={ref} aria-labelledby="who-heading" className="px-4 py-12 sm:px-8 md:py-16 lg:flex lg:h-[calc(100svh-var(--navbar-offset))] lg:min-h-[34rem] lg:flex-col lg:py-8 lg:justify-center">
      {/* Desktop: one screen tall; the portrait height is capped to the screen so nothing spills over */}
      <div className="mx-auto grid w-full max-w-[2400px] gap-8 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-12">
        {/* ---- Left: portrait ---- */}
        <div>
          <figure data-reveal className="rounded-[2rem] bg-[#0b0a08]/[0.04] p-1.5 ring-1 ring-[#0b0a08]/8">
            <div className="relative aspect-[4/5] overflow-hidden lg:h-[calc(100svh-var(--navbar-offset)-4rem-0.75rem)] lg:max-h-[52rem] lg:min-h-[28rem] rounded-[calc(2rem-0.375rem)] bg-[#062018]">
              <Image
                data-studio
                src={studio}
                alt="Sandeep Singh in a black suit, standing in a green-lit studio"
                fill
                sizes="(min-width: 1024px) 480px, 100vw"
                // Wide photo with him on the right: crop toward him. Scale hides its baked-in frame line.
                className="scale-[1.18] object-cover object-[64%_50%]"
              />
              <figcaption className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-full bg-black/45 px-4 py-2.5 text-[10px] tracking-[0.16em] text-white/85 uppercase backdrop-blur-md">
                <span>Sandeep Singh</span>
                <span className="text-[#f5c400]">Founder &amp; CEO</span>
              </figcaption>
            </div>
          </figure>
        </div>

        {/* ---- Right: words ---- */}
        <div>
          <Eyebrow index="03">Who I am</Eyebrow>
          <h2 id="who-heading" className="sr-only">
            Who I am
          </h2>
          <p
            data-paragraph
            className="mt-5 text-[clamp(1.6rem,2.7vw,3rem)] leading-[1.14] font-medium tracking-[-0.04em]"
          >
            {/* Split into words so each can fade in on its own; *starred* words get the yellow marker */}
            {whoIAm.split(" ").map((raw, index) => {
              const accent = raw.startsWith("*");
              const word = raw.replaceAll("*", "");
              return (
                <span
                  key={index}
                  data-word
                  className={accent ? "accent-mark" : ""}
                >
                  {word}{" "}
                </span>
              );
            })}
          </p>

          <div className="mt-8 flex flex-wrap items-end justify-between gap-8">
            <Image
              data-signature
              src="/sandeep-signature.webp"
              alt="Sandeep Singh's signature"
              width={480}
              height={115}
              className="h-auto w-[min(70vw,320px)] brightness-0"
            />
            <PillButton href="/about" tone="dark">
              Read the full story
            </PillButton>
          </div>
        </div>
      </div>
    </section>
  );
}
