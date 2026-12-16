// -----------------------------------------------------------------------------
// CONTACT — dark design. Two one-screen sections:
//   1. "Switchboard": huge "Let's talk." with four big contact lines (each a
//      full-width row that wipes yellow on hover) on the left, and a project
//      brief form on the right (sends via WhatsApp / email, see BriefForm).
//   2. "Find the office": dark map of Laxmi Nagar + address card + both
//      companies that work from there.
// Details live in data/contact.ts.
// -----------------------------------------------------------------------------

import type { Metadata } from "next";
import Image from "next/image";
import HomeReveals from "@/components/home/HomeReveals";
import Accent from "@/components/home/Accent";
import Eyebrow from "@/components/home/Eyebrow";
import PillButton from "@/components/home/PillButton";
import BriefForm from "@/components/contact-dark/BriefForm";
import { channels, office } from "@/data/contact";
import "@/components/home/home.css";

export const metadata: Metadata = {
  title: "Contact | Sandeep Singh",
  description: "WhatsApp, call or email Sandeep Singh, or send a project brief. Office in Laxmi Nagar, New Delhi.",
};

export default function ContactPage() {
  return (
    <HomeReveals className="bg-[#0b0a08] text-[#f4f1ea]">
      {/* ======================= 1. SWITCHBOARD ======================= */}
      <section
        aria-labelledby="contact-heading"
        className="relative isolate -mt-[var(--navbar-offset)] overflow-hidden px-4 pt-[calc(var(--navbar-offset)+1.5rem)] pb-12 sm:px-8 lg:h-[100svh] lg:min-h-[44rem] lg:pt-[calc(var(--navbar-offset)+1.5rem)] lg:pb-6"
      >
        {/* Soft yellow glow, bottom-left */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_60%_at_10%_100%,rgba(245,196,0,0.14),transparent_70%)]" />

        <div className="mx-auto grid h-full w-full max-w-[2400px] gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
          {/* ---- Left: headline + contact lines ---- */}
          <div className="flex flex-col">
            <Eyebrow index="00" dark>
              Contact
            </Eyebrow>
            <h1 id="contact-heading" data-reveal className="mt-3 text-[clamp(3.6rem,min(11vw,24vh),15rem)] leading-[0.82] font-semibold tracking-[-0.07em]">
              <Accent text="Let's *talk.*" accentClass="text-[#f5c400]" />
            </h1>
            <p data-reveal className="mt-4 max-w-[30rem] text-[clamp(15px,1.1vw,18px)] leading-relaxed text-white/60">
              New brand, a website, a campaign or an event. Pick a line, or send a brief and Sandeep&apos;s team will get back to you.
            </p>

            {/* Contact lines: big rows that share the leftover height, yellow wipe from the left on hover */}
            <ul data-reveal-stagger className="mt-6 flex flex-col border-t border-white/15 lg:mt-8 lg:min-h-0 lg:flex-1">
              {channels.map((channel) => (
                <li key={channel.label} className="lg:flex lg:flex-1">
                  <a
                    href={channel.href}
                    target={channel.href.startsWith("http") ? "_blank" : undefined}
                    rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group relative flex flex-1 items-center gap-4 overflow-hidden border-b border-white/15 px-1 py-[clamp(0.8rem,2.8vh,2.2rem)] transition-colors duration-500 hover:text-[#0b0a08] focus-visible:outline-2 focus-visible:outline-[#f5c400]"
                  >
                    {/* The wipe */}
                    <span aria-hidden="true" className="absolute inset-0 -z-10 origin-left scale-x-0 bg-[#f5c400] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-x-100" />
                    <span className="w-24 shrink-0 text-[11px] tracking-[0.16em] text-white/45 uppercase transition-colors group-hover:text-[#0b0a08]/60">{channel.label}</span>
                    <span className="min-w-0 flex-1 truncate text-[clamp(1.15rem,min(2.3vw,4.6vh),3rem)] font-semibold tracking-[-0.04em]">{channel.value}</span>
                    <span className="hidden text-[12px] text-white/45 transition-colors group-hover:text-[#0b0a08]/60 sm:block lg:hidden 2xl:block">{channel.note}</span>
                    <span aria-hidden="true" className="text-[1.4rem] transition-transform duration-500 group-hover:rotate-45">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ---- Right: brief form in a bezel card ---- */}
          <div data-reveal className="rounded-[2rem] bg-white/[0.04] p-1.5 ring-1 ring-white/10 lg:min-h-0">
            <div className="flex h-full flex-col rounded-[calc(2rem-0.375rem)] bg-[#14120e] p-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-[clamp(1.6rem,2.2vw,2.4rem)] leading-none font-semibold tracking-[-0.045em]">Send a brief</h2>
                  <p className="mt-2 text-[14px] text-white/55">Takes a minute. Goes straight to WhatsApp.</p>
                </div>
                <span className="rounded-full bg-[#f5c400]/10 px-3 py-1.5 text-[11px] tracking-[0.14em] text-[#f5c400] uppercase ring-1 ring-[#f5c400]/30">
                  ● Open for projects
                </span>
              </div>
              <div className="mt-5 min-h-0 flex-1">
                <BriefForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= 2. THE OFFICE ======================= */}
      <section aria-labelledby="office-heading" className="border-t border-white/10 px-4 py-12 sm:px-8 md:py-16 lg:flex lg:h-[calc(100svh-var(--navbar-offset))] lg:min-h-[36rem] lg:py-8">
        <div className="mx-auto grid w-full max-w-[2400px] gap-3 lg:grid-cols-[minmax(0,1.6fr)_minmax(22rem,1fr)]">
          {/* Map (Google embed, darkened with CSS so it matches the theme) */}
          <div data-reveal className="relative min-h-[22rem] overflow-hidden rounded-[1.6rem] ring-1 ring-white/10">
            <iframe
              title="Map: Lets Digital Marketing office, Laxmi Nagar, New Delhi"
              src={office.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full [filter:grayscale(1)_invert(0.92)_contrast(0.9)]"
            />
            {/* Yellow pin label floating on the map */}
            <span className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-[#f5c400] px-4 py-2 text-[12px] font-semibold text-[#0b0a08]">
              ● Laxmi Nagar, New Delhi
            </span>
          </div>

          {/* Address card */}
          <div data-reveal className="flex flex-col justify-between gap-8 rounded-[1.6rem] bg-[#f5c400] p-7 text-[#0b0a08] sm:p-9">
            <div>
              <p className="text-[11px] tracking-[0.18em] text-[#0b0a08]/60 uppercase">(01) — The office</p>
              <h2 id="office-heading" className="mt-4 text-[clamp(2.2rem,3.6vw,4.2rem)] leading-[0.92] font-semibold tracking-[-0.055em]">
                Come say hello.
              </h2>
              <address className="mt-5 text-[clamp(16px,1.3vw,20px)] leading-snug font-medium not-italic">
                {office.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>

            {/* Both companies work from here */}
            <div>
              <p className="text-[11px] tracking-[0.18em] text-[#0b0a08]/60 uppercase">Home to</p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <span className="rounded-xl bg-white px-3 py-2">
                  <Image src="/ldm-logo.webp" alt="Lets Digital Marketing" width={420} height={217} className="h-9 w-auto" />
                </span>
                <span className="rounded-xl bg-white px-3 py-3">
                  <Image src="/fusionviral-logo.webp" alt="Fusion Viral" width={1619} height={248} className="h-5 w-auto" />
                </span>
              </div>
              <PillButton href={office.mapLink} tone="dark" className="mt-6">
                Open in Google Maps
              </PillButton>
            </div>
          </div>
        </div>
      </section>
    </HomeReveals>
  );
}
