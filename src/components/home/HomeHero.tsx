"use client";

// -----------------------------------------------------------------------------
// HOME HERO
// Layers, back to front:
//   0. Dark stage: CSS spotlight + faint vertical rules.
//   1. "Building brands" in huge type BEHIND Sandeep (his head overlaps it).
//   2. Three.js canvas (hero-stage.ts): portrait that materialises behind a
//      yellow scan line, liquid ripple on hover, drifting dust with depth.
//   3. "that *grow* online." IN FRONT of him, plus the bottom info bar.
// GSAP: letter-by-letter entrance, reveal of the portrait, scroll parallax
// (back type and front type move at different speeds = depth).
// -----------------------------------------------------------------------------

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { hero } from "@/data/home";
import portrait from "../../../public/about-sandeep-cutout.webp";
import Accent from "./Accent";
import { mountHeroStage } from "./hero-stage";
import PillButton from "./PillButton";

export default function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    gsap.registerPlugin(ScrollTrigger);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const stage = mountHeroStage({
      canvas,
      host: section,
      photoSrc: portrait.src,
      photoAspect: portrait.width / portrait.height,
      reduceMotion,
    });
    if (!stage) setWebglFailed(true);

    const ctx = gsap.context(() => {
      if (reduceMotion) return;

      // ---- Entrance timeline ------------------------------------------------
      const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
      intro
        // Letters of "Building brands" rise out of their line one by one
        .from("[data-letter]", { yPercent: 115, duration: 1.4, stagger: 0.035 }, 0.1)
        // Words of the front line
        .from("[data-front-word]", { yPercent: 115, duration: 1.3, stagger: 0.08 }, 0.9)
        .from("[data-hero-fade]", { autoAlpha: 0, y: 20, duration: 1.1, stagger: 0.08 }, 1.2);
      // Portrait scan-line reveal (waits for the photo to load)
      if (stage) {
        stage.ready.then(() => {
          gsap.to(stage.uniforms.reveal, { value: 1, duration: 2.6, ease: "power2.inOut", delay: 0.2 });
        });
      }

      // ---- Scroll: layers move at different speeds (depth) ------------------
      const scrollOptions = { trigger: section, start: "top top", end: "bottom top", scrub: true };
      gsap.to("[data-back-type]", { yPercent: 35, ease: "none", scrollTrigger: scrollOptions });
      gsap.to("[data-front-type]", { yPercent: -40, ease: "none", scrollTrigger: scrollOptions });
      if (stage) gsap.to(stage.uniforms.scroll, { value: 1, ease: "none", scrollTrigger: scrollOptions });
    }, section);

    return () => {
      ctx.revert();
      stage?.dispose();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="home-hero-heading"
      // Pulled up under the fixed navbar (same trick as About/Contact) so the stage runs behind it.
      className="relative isolate -mt-[var(--navbar-offset)] flex min-h-[100dvh] flex-col overflow-hidden bg-[#0b0a08] pt-[var(--navbar-offset)] text-[#f4f1ea]"
    >
      {/* ---- 0. Stage: spotlight + vertical rules ---- */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_42%_60%_at_50%_42%,rgba(190,140,70,0.28),transparent_70%),radial-gradient(ellipse_80%_50%_at_50%_110%,rgba(245,196,0,0.10),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [background-image:linear-gradient(90deg,rgba(244,241,234,0.045)_1px,transparent_1px)] [background-size:calc(100%/6)_100%] [mask-image:linear-gradient(transparent,#000_20%,#000_70%,transparent)] md:[background-size:calc(100%/12)_100%]"
      />

      <h1 id="home-hero-heading" className="sr-only">
        {hero.lineOne} {hero.lineTwo.replaceAll("*", "")}
      </h1>

      {/* ---- 1. Back type (behind the portrait) ---- */}
      <div data-back-type aria-hidden="true" className="relative z-0 mx-auto w-full max-w-[2400px] px-4 pt-[4vh] sm:px-8 md:pt-[5vh]">
        {/* Desktop: the two words sit at the far left and far right, leaving the centre
            free for his face. Phones: one word per line, "brands" pushed right. */}
        <p className="flex flex-col text-[clamp(4.2rem,11.2vw,13.5rem)] leading-[0.82] font-semibold tracking-[-0.065em] text-[#efe9dc] lg:flex-row lg:justify-between">
          {hero.lineOne.split(" ").map((word) => (
            // Each word is its own masked box; on phones each word takes its own line.
            <span key={word} className="inline-block overflow-hidden pb-[0.04em] align-top max-lg:last:self-end">
              {word.split("").map((letter, index) => (
                <span key={index} data-letter className="inline-block">
                  {letter}
                </span>
              ))}
            </span>
          ))}
        </p>
      </div>

      {/* ---- 2. Three.js canvas (portrait + dust) ---- */}
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 z-10 size-full" />
      {webglFailed && (
        // Plain image if WebGL is not available
        <Image
          src={portrait}
          alt=""
          priority
          sizes="60vw"
          className="absolute bottom-0 left-1/2 z-10 h-[88%] w-auto -translate-x-1/2 [mask-image:linear-gradient(#000_60%,transparent)]"
        />
      )}

      {/* ---- 2b. Middle-left (desktop only): name + intro, so the dark area under
          "Building" isn't empty. Vertically centred between the two type lines,
          left edge lines up with the headline. ---- */}
      <div className="pointer-events-none absolute inset-x-0 top-[57%] z-20 hidden -translate-y-1/2 lg:block">
        <div data-hero-fade className="pointer-events-auto mx-auto w-full max-w-[2400px] px-8">
          <div className="relative w-[min(33vw,40rem)]">
            <Image
              src="/sandeep-signature.webp"
              alt=""
              aria-hidden="true"
              width={480}
              height={115}
              className="pointer-events-none absolute -top-16 left-24 w-[min(26vw,380px)] max-w-none opacity-[0.08] brightness-0 invert"
            />
            <div className="relative border-l-2 border-[#f5c400] pl-6">
              <p className="text-[11px] tracking-[0.22em] text-white/45 uppercase">Hello, I&apos;m</p>
              <p className="mt-2 text-[clamp(2.4rem,4.2vw,5.6rem)] leading-[0.9] font-semibold tracking-[-0.055em] text-[#f4f1ea]">
                Sandeep Singh
              </p>
              <p className="mt-3 text-[12px] tracking-[0.2em] text-[#f5c400] uppercase">
                {hero.role} · {hero.location}
              </p>
              <p className="mt-4 text-[clamp(15px,1.05vw,18px)] leading-relaxed text-white/60">
                I run {hero.companies.replace(" — ", " and ")}: strategy, branding, websites, events and production from one team.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ---- 3. Front type + info bar (in front of the portrait) ---- */}
      <div className="relative z-20 mt-auto">
        {/* Same max width + side padding as the back type, so both lines share one edge */}
        <div data-front-type aria-hidden="true" className="mx-auto w-full max-w-[2400px] px-4 text-right sm:px-8">
          <p className="text-[clamp(3rem,8.4vw,9.6rem)] leading-[0.9] font-semibold tracking-[-0.06em]">
            {hero.lineTwo.split(" ").map((word, index) => (
              <span key={index} className="ml-[0.2em] inline-block overflow-hidden pb-[0.1em] align-bottom">
                <span data-front-word className="inline-block">
                  <Accent text={word} accentClass="text-[#f5c400] pr-[0.06em]" />
                </span>
              </span>
            ))}
          </p>
        </div>

        {/* Info bar: role / scroll cue / buttons */}
        <div className="mt-6 border-t border-white/10 bg-[linear-gradient(transparent,#0b0a08_40%)]">
          {/* Three equal columns, all bottom-aligned on one baseline:
              info (left) · scroll cue (centre) · buttons (right).
              Extra right padding keeps the buttons clear of the floating WhatsApp icon. */}
          <div className="mx-auto grid w-full max-w-[2400px] gap-6 py-6 pr-20 pl-4 sm:pr-24 sm:pl-8 md:grid-cols-[1fr_auto_1fr] md:items-end">
          {/* Left (phones/tablets): name credit, like a signed caption under a portrait.
              Thin yellow rule on the left edge, big name, role + companies small below,
              his signature faintly behind. Phones: sits above the buttons. */}
          <div data-hero-fade className="relative order-1 md:order-none lg:hidden">
            <Image
              src="/sandeep-signature.webp"
              alt=""
              aria-hidden="true"
              width={480}
              height={115}
              className="pointer-events-none absolute -top-10 left-8 w-[min(60vw,300px)] max-w-none opacity-[0.08] brightness-0 invert"
            />
            <div className="relative border-l-2 border-[#f5c400] pl-4 md:pl-5">
              <p className="text-[clamp(1.7rem,2.6vw,2.6rem)] leading-none font-semibold tracking-[-0.05em] text-[#f4f1ea]">
                Sandeep Singh
              </p>
              <p className="mt-2 text-[11px] tracking-[0.2em] text-[#f5c400] uppercase">{hero.role}</p>
              <p className="mt-1 text-[11px] leading-relaxed tracking-[0.14em] text-white/50 uppercase">
                {hero.companies} · {hero.location}
              </p>
            </div>
          </div>

          {/* Left (desktop): what he does, one quiet line (name block moved up, see "Middle-left" above) */}
          <p data-hero-fade className="hidden max-w-[40rem] text-[11px] leading-relaxed tracking-[0.14em] text-white/50 uppercase lg:block">
            <span className="text-[#f5c400]">●</span> Strategy · Branding · Digital growth · Websites · Events · Production
          </p>

          {/* Scroll cue: a thin line with a dot travelling down it (CSS animation) */}
          <div data-hero-fade aria-hidden="true" className="hidden flex-col items-center gap-2 md:flex md:self-end">
            <span className="text-[10px] tracking-[0.3em] text-white/40 uppercase">Scroll</span>
            <span className="relative h-8 w-px overflow-hidden bg-white/15">
              <span className="absolute inset-x-0 top-0 h-3 animate-[scroll-cue_1.8s_cubic-bezier(0.65,0,0.35,1)_infinite] bg-[#f5c400]" />
            </span>
          </div>

          {/* Right: buttons */}
          <div data-hero-fade className="order-2 flex flex-wrap items-center gap-3 md:order-none md:flex-nowrap md:justify-end">
            <PillButton href="/contact">Start a project</PillButton>
            <PillButton href="/about" tone="ghost">
              His story
            </PillButton>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
