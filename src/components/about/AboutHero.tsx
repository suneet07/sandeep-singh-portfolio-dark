// -----------------------------------------------------------------------------
// ABOUT · 1. HERO — "profile file"
// Desktop (one screen): headline left, a tall yellow arch in the middle with his
// cut-out portrait standing in it (head breaks out over the top), fact sheet on
// the right. Behind everything, his name runs as a huge outlined marquee.
// Phones: headline, arch + portrait, then the fact sheet.
// Desktop: teeno columns vertically centred, arch poora dikhta hai (neeche se cut
// nahi hota) aur headline apna column bharta hai taaki arch beech me balanced lage.
// -----------------------------------------------------------------------------

import Image from "next/image";
import portrait from "../../../public/about-sandeep-cutout.webp";
import { facts } from "@/data/about";
import Accent from "../home/Accent";
import Eyebrow from "../home/Eyebrow";

export default function AboutHero() {
  return (
    <section
      aria-labelledby="about-heading"
      // Pulled up under the fixed navbar so the page starts dark edge to edge
      className="relative isolate -mt-[var(--navbar-offset)] overflow-hidden px-4 pt-[calc(var(--navbar-offset)+1.5rem)] sm:px-8 lg:h-[100svh] lg:min-h-[44rem] lg:pt-[var(--navbar-offset)]"
    >
      {/* ---- Background: giant outlined name, sliding slowly (CSS marquee) ---- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-[6%] -z-10 overflow-hidden">
        <div className="flex w-max animate-[about-marquee_40s_linear_infinite] whitespace-nowrap">
          {[0, 1].map((copy) => (
            <span
              key={copy}
              className="pr-[0.3em] text-[clamp(7rem,22vw,26rem)] leading-none font-semibold tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgba(244,241,234,0.09)]"
            >
              Sandeep Singh · Sandeep Singh ·
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto grid h-full w-full max-w-[2400px] gap-8 lg:grid-cols-[1fr_minmax(20rem,30vw)_1fr] lg:items-center lg:gap-[3vw]">
        {/* ---- Left: headline ---- */}
        <div>
          <Eyebrow index="00" dark>
            About
          </Eyebrow>
          <h1
            id="about-heading"
            data-reveal
            className="mt-4 text-[clamp(2.8rem,5.6vw,8rem)] leading-[0.9] font-semibold tracking-[-0.06em]"
          >
            <Accent text="The founder behind *two* brands." accentClass="text-[#f5c400]" />
          </h1>
          <p data-reveal className="mt-5 max-w-[30rem] text-[clamp(15px,1.1vw,18px)] leading-relaxed text-white/60">
            Sandeep Singh runs Lets Digital Marketing and Fusion Viral from New Delhi: one team for
            strategy, branding, websites, growth, events and production.
          </p>
        </div>

        {/* ---- Middle: yellow arch + portrait ---- */}
        <div data-reveal className="relative mx-auto h-[min(72vh,34rem)] w-full max-w-[24rem] lg:h-[min(80%,60rem)] lg:max-w-none">
          {/* The arch (rounded top) sits a bit lower than the image so his head pops out */}
          <div aria-hidden="true" className="absolute inset-x-0 top-[14%] bottom-0 rounded-t-[999px] rounded-b-[1.5rem] bg-[#f5c400]" />
          {/* Thin ring echoing the arch */}
          <div aria-hidden="true" className="absolute -inset-x-3 top-[11%] -bottom-3 rounded-t-[999px] rounded-b-[2rem] border border-[#f5c400]/40" />
          <Image
            src={portrait}
            alt="Sandeep Singh in a black suit and blue glasses"
            priority
            sizes="(min-width: 1024px) 30vw, 80vw"
            className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 object-contain object-bottom"
          />
          {/* Name tag stuck on the arch */}
          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-[#0b0a08] px-4 py-2 text-[11px] tracking-[0.18em] whitespace-nowrap text-[#f4f1ea] uppercase">
            <span className="text-[#f5c400]">●</span> Sandeep Singh
          </p>
        </div>

        {/* ---- Right: fact sheet ---- */}
        <dl data-reveal-stagger className="border-t border-white/15 pb-10 lg:pb-0">
          {facts.map((fact, index) => (
            <div key={fact.label} className="grid grid-cols-[2rem_6.5rem_1fr] items-baseline gap-2 border-b border-white/15 py-3">
              <span className="text-[11px] text-[#f5c400] tabular-nums">{String(index + 1).padStart(2, "0")}</span>
              <dt className="text-[11px] tracking-[0.16em] text-white/45 uppercase">{fact.label}</dt>
              <dd className="text-[clamp(14px,1vw,17px)] font-medium">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
