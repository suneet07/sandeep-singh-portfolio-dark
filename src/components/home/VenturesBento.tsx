"use client";

// -----------------------------------------------------------------------------
// COMPANIES (dark section) — his two companies, side by side, equal weight.
// Each card: big logo on a white plate, a photo strip on tall screens, name, what it is (1 line meta),
// a real description from the company's own website, the six things it does,
// and a button to the website. Copy lives in data/home.ts (ventures).
//   Lets Digital Marketing → dark card, faint office photo, yellow accents
//   Fusion Viral           → blue card, orbit lines
// Desktop: one screen tall, both cards fill the height. Mobile: stacked.
// GSAP: cards tilt slightly toward the mouse (desktop + real mouse only).
// -----------------------------------------------------------------------------

import { gsap } from "gsap";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { ventures } from "@/data/home";
import Accent from "./Accent";
import Eyebrow from "./Eyebrow";
import PillButton from "./PillButton";

type Company = (typeof ventures)["agency"] | (typeof ventures)["viral"];

// One company card. `blue` switches the Fusion Viral colours on.
function CompanyCard({ company, index, blue = false }: { company: Company; index: string; blue?: boolean }) {
  return (
    <article data-tilt className="rounded-[2rem] bg-white/[0.04] p-1.5 ring-1 ring-white/10 [transform-style:preserve-3d]">
      <div
        className={`relative flex h-full flex-col overflow-hidden rounded-[calc(2rem-0.375rem)] p-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)] sm:p-8 lg:p-[clamp(1.5rem,2.4vw,2.75rem)] ${
          blue ? "bg-[linear-gradient(150deg,#3150d8,#17246e)]" : "bg-[#14120e]"
        }`}
      >
        {/* ---- Background decoration ---- */}
        {blue ? (
          <svg aria-hidden="true" viewBox="0 0 400 300" className="pointer-events-none absolute -right-24 -bottom-28 h-[120%] opacity-25" fill="none" stroke="white">
            <circle cx="300" cy="260" r="80" />
            <circle cx="300" cy="260" r="140" />
            <circle cx="300" cy="260" r="200" />
          </svg>
        ) : (
          <>
            <Image src="/footer-computer.jpg" alt="" fill sizes="50vw" className="object-cover opacity-25 mix-blend-luminosity" />
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(160deg,rgba(11,10,8,0.4),#0b0a08_70%)]" />
          </>
        )}

        {/* ---- Top: big logo plate + number ---- */}
        <div className="relative flex items-start justify-between gap-4">
          <span className="rounded-2xl bg-white px-[clamp(1.25rem,1.6vw,2rem)] py-[clamp(1rem,1.8vh,1.6rem)] shadow-[0_10px_40px_-12px_rgba(0,0,0,0.6)]">
            <Image
              src={company.logo.src}
              alt={`${company.name} logo`}
              width={company.logo.w}
              height={company.logo.h}
              className={blue ? "h-[clamp(1.6rem,4.4vh,3.6rem)] w-auto" : "h-[clamp(3rem,9vh,7.5rem)] w-auto"}
            />
          </span>
          <span aria-hidden="true" className="text-[clamp(3rem,min(5vw,11vh),9rem)] leading-[0.8] font-semibold tracking-[-0.07em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.35)]">
            {index}
          </span>
        </div>

        {/* ---- Photo strip: only on tall screens (900px+ high), fills the space
            between logo and text so big monitors don't show an empty card ---- */}
        <div className="relative mt-5 hidden min-h-0 flex-1 overflow-hidden rounded-2xl ring-1 ring-white/15 [@media(min-height:880px)]:lg:block">
          <Image src={company.photo.src} alt={company.photo.alt} fill sizes="45vw" className="object-cover" />
        </div>

        {/* ---- Middle: name + description ---- */}
        <div className="relative mt-auto pt-6">
          <p className={`text-[clamp(11px,1.3vh,13px)] tracking-[0.18em] uppercase ${blue ? "text-white/70" : "text-[#f5c400]"}`}>
            {company.tag} <span className="text-white/40">·</span> {company.meta}
          </p>
          <h3 className="mt-2 text-[clamp(2.2rem,min(3.8vw,7vh),5.6rem)] leading-[0.92] font-semibold tracking-[-0.055em]">{company.name}</h3>
          <p className={`mt-3 max-w-[40rem] text-[clamp(15px,min(1.15vw,2.1vh),20px)] leading-relaxed ${blue ? "text-white/80" : "text-white/65"}`}>{company.text}</p>

          {/* What it does: 2 columns, thin rules between rows */}
          <ul className="mt-5 grid grid-cols-2 gap-x-6 border-t border-white/15 sm:grid-cols-3">
            {company.services.map((service) => (
              <li key={service} className="flex items-center gap-2 border-b border-white/15 py-[clamp(0.55rem,1.3vh,1rem)] text-[clamp(13px,1.6vh,16px)] font-medium">
                <span aria-hidden="true" className={`size-1.5 shrink-0 rounded-full ${blue ? "bg-white" : "bg-[#f5c400]"}`} />
                {service}
              </li>
            ))}
          </ul>

          <PillButton href={company.href} tone={blue ? "light" : "yellow"} className="mt-6">
            Visit {company.cta}
          </PillButton>
        </div>
      </div>
    </article>
  );
}

export default function VenturesBento() {
  const gridRef = useRef<HTMLDivElement>(null);

  // 3D tilt toward the mouse (desktop with a real mouse only)
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce), (hover: none), (max-width: 1023px)").matches) return;

    const cleanups = Array.from(grid.querySelectorAll<HTMLElement>("[data-tilt]")).map((card) => {
      const rotX = gsap.quickTo(card, "rotationX", { duration: 0.8, ease: "power3.out" });
      const rotY = gsap.quickTo(card, "rotationY", { duration: 0.8, ease: "power3.out" });
      gsap.set(card, { transformPerspective: 1400 });
      function onMove(event: PointerEvent) {
        const rect = card.getBoundingClientRect();
        rotY(((event.clientX - rect.left) / rect.width - 0.5) * 4);
        rotX(-((event.clientY - rect.top) / rect.height - 0.5) * 4);
      }
      function onLeave() {
        rotX(0);
        rotY(0);
      }
      card.addEventListener("pointermove", onMove);
      card.addEventListener("pointerleave", onLeave);
      return () => {
        card.removeEventListener("pointermove", onMove);
        card.removeEventListener("pointerleave", onLeave);
      };
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return (
    <section
      aria-labelledby="ventures-heading"
      // Desktop: exactly one screen tall (below the navbar); the two cards take the leftover height
      className="bg-[#0b0a08] px-4 py-12 text-[#f4f1ea] sm:px-8 md:py-16 lg:flex lg:h-[calc(100svh-var(--navbar-offset))] lg:min-h-[40rem] lg:flex-col lg:py-6"
    >
      <div className="mx-auto w-full max-w-[2400px] lg:flex lg:min-h-0 lg:flex-1 lg:flex-col">
        {/* Header: one row */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow index="02" dark>
              Companies
            </Eyebrow>
            <h2 id="ventures-heading" data-reveal className="mt-3 text-[clamp(2.2rem,3.8vw,4.2rem)] leading-[0.95] font-semibold tracking-[-0.055em]">
              <Accent text="Two companies, *one* team behind them." accentClass="text-[#f5c400]" />
            </h2>
          </div>
          <p data-reveal className="max-w-[24rem] text-[15px] leading-relaxed text-white/60">
            Both run from the same office in Laxmi Nagar, New Delhi, so a brand can move from plan to campaign to event without changing hands.
          </p>
        </div>

        {/* Two equal cards */}
        <div ref={gridRef} data-reveal-stagger className="mt-5 grid gap-3 lg:min-h-0 lg:flex-1 lg:grid-cols-2">
          <CompanyCard company={ventures.agency} index="01" />
          <CompanyCard company={ventures.viral} index="02" blue />
        </div>
      </div>
    </section>
  );
}
