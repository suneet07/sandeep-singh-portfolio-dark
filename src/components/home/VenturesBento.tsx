"use client";

// -----------------------------------------------------------------------------
// VENTURES (dark section) — asymmetric bento of three "double-bezel" cards:
//   big   : Lets Digital Marketing (photo, logo, button)   — 7 of 12 columns, 2 rows
//   small : Fusion Viral (blue)                             — 5 columns
//   small : Events & Production (sand)                      — 5 columns
// Each card = outer shell (thin ring + padding) holding an inner core, like a
// glass plate in a tray. GSAP: cards tilt in 3D toward the mouse.
// Mobile: single column, no tilt.
// -----------------------------------------------------------------------------

import { gsap } from "gsap";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { ventures } from "@/data/home";
import Accent from "./Accent";
import Eyebrow from "./Eyebrow";
import PillButton from "./PillButton";

// Little pill in the top-left corner of each card
function Tag({ children, onLight = false }: { children: React.ReactNode; onLight?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] tracking-[0.16em] uppercase ${
        onLight ? "bg-[#0b0a08] text-[#f4f1ea]" : "bg-white/10 text-white ring-1 ring-white/15"
      }`}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-[#f5c400]" />
      {children}
    </span>
  );
}

// Outer shell + inner core. `data-tilt` marks it for the 3D hover.
function Shell({ className = "", coreClass = "", children }: { className?: string; coreClass?: string; children: React.ReactNode }) {
  return (
    <article data-tilt className={`rounded-[2rem] bg-white/[0.04] p-1.5 ring-1 ring-white/10 [transform-style:preserve-3d] ${className}`}>
      <div className={`relative h-full overflow-hidden rounded-[calc(2rem-0.375rem)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)] ${coreClass}`}>
        {children}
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
      gsap.set(card, { transformPerspective: 1200 });
      function onMove(event: PointerEvent) {
        const rect = card.getBoundingClientRect();
        rotY(((event.clientX - rect.left) / rect.width - 0.5) * 7);
        rotX(-((event.clientY - rect.top) / rect.height - 0.5) * 7);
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
    <section aria-labelledby="ventures-heading" // Desktop: exactly one screen tall (below the navbar); the bento grid takes the leftover height
      className="bg-[#0b0a08] px-4 py-12 text-[#f4f1ea] sm:px-8 md:py-16 lg:flex lg:h-[calc(100svh-var(--navbar-offset))] lg:min-h-[34rem] lg:flex-col lg:py-8">
      <div className="mx-auto w-full max-w-[2400px] lg:flex lg:min-h-0 lg:flex-1 lg:flex-col">
        <div className="grid gap-4 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <Eyebrow index="02" dark>
              Companies
            </Eyebrow>
            <h2
              id="ventures-heading"
              data-reveal
              className="mt-3 text-[clamp(2.4rem,4.6vw,4.8rem)] leading-[0.92] font-semibold tracking-[-0.055em]"
            >
              <Accent text="Two companies, *one* team behind them." accentClass="text-[#f5c400]" />
            </h2>
          </div>
          <p data-reveal className="max-w-[26rem] text-[16px] leading-relaxed text-white/60 md:justify-self-end">
            An agency that builds and grows brands, a venture that makes them travel, and a crew that brings it all to life on the ground.
          </p>
        </div>

        <div ref={gridRef} data-reveal-stagger className="mt-6 grid gap-3 lg:min-h-0 lg:flex-1 lg:grid-cols-12 lg:grid-rows-[repeat(2,minmax(0,1fr))]">
          {/* ---- Big card: Lets Digital Marketing ---- */}
          <Shell className="lg:col-span-7 lg:row-span-2" coreClass="flex min-h-[26rem] flex-col justify-between bg-[#14120e] p-6 sm:p-8 lg:min-h-0">
            <Image
              src="/footer-computer.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 760px, 100vw"
              className="object-cover opacity-40 mix-blend-luminosity"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(200deg,transparent_10%,#0b0a08_75%)]" />
            <div className="relative flex items-start justify-between gap-4">
              <Tag>{ventures.agency.tag}</Tag>
              <span className="rounded-xl bg-[#f4f1ea] px-3 py-2">
                <Image src="/ldm-logo.webp" alt="Lets Digital Marketing logo" width={420} height={217} className="h-9 w-auto" />
              </span>
            </div>
            <div className="relative">
              <h3 className="max-w-[12ch] text-[clamp(2.2rem,3.6vw,4rem)] leading-[0.92] font-semibold tracking-[-0.055em]">
                {ventures.agency.name}
              </h3>
              <p className="mt-4 max-w-[30rem] text-[16px] leading-relaxed text-white/65">{ventures.agency.text}</p>
              <PillButton href={ventures.agency.href} className="mt-5">
                {ventures.agency.cta}
              </PillButton>
            </div>
          </Shell>

          {/* ---- Small card: Fusion Viral ---- */}
          <Shell className="lg:col-span-5" coreClass="flex min-h-[15rem] flex-col justify-between bg-[linear-gradient(150deg,#3150d8,#17246e)] p-6 sm:p-7 lg:min-h-0">
            {/* Decorative orbit lines */}
            <svg aria-hidden="true" viewBox="0 0 400 300" className="absolute -right-16 -bottom-24 h-[130%] opacity-30" fill="none" stroke="white">
              <circle cx="300" cy="260" r="80" />
              <circle cx="300" cy="260" r="140" />
              <circle cx="300" cy="260" r="200" />
            </svg>
            <div className="relative flex items-start justify-between gap-4">
              <Tag>{ventures.viral.tag}</Tag>
              <span className="rounded-xl bg-white px-3 py-2.5">
                <Image src="/fusionviral-logo.webp" alt="Fusion Viral logo" width={1619} height={248} className="h-5 w-auto" />
              </span>
            </div>
            <div className="relative">
              <h3 className="text-[clamp(2rem,3vw,2.8rem)] leading-none font-semibold tracking-[-0.05em]">{ventures.viral.name}</h3>
              <p className="mt-3 max-w-[22rem] text-[15px] leading-relaxed text-white/75">{ventures.viral.text}</p>
            </div>
          </Shell>

          {/* ---- Small card: Events & Production ---- */}
          <Shell className="lg:col-span-5" coreClass="flex min-h-[15rem] flex-col justify-between bg-[#e9e0d3] p-6 text-[#0b0a08] sm:p-7 lg:min-h-0">
            <span aria-hidden="true" className="pointer-events-none absolute -top-10 -right-6 text-[13rem] leading-none text-[#a9603c]/15">
              ✷
            </span>
            <div className="relative">
              <Tag onLight>{ventures.ground.tag}</Tag>
            </div>
            <div className="relative">
              <h3 className="text-[clamp(2rem,3vw,2.8rem)] leading-none font-semibold tracking-[-0.05em]">
                <Accent text={ventures.ground.name} />
              </h3>
              <p className="mt-3 max-w-[22rem] text-[15px] leading-relaxed text-[#0b0a08]/70">{ventures.ground.text}</p>
            </div>
          </Shell>
        </div>
      </div>
    </section>
  );
}
