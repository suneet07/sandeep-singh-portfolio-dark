"use client";

// -----------------------------------------------------------------------------
// FOOTER — restyled to match the home page theme (ink, paper, yellow, Geist).
// Dense on purpose (client dislikes empty space):
//   1. A row of four columns: short intro, pages, contact, social.
//   2. A giant "SANDEEP SINGH" wordmark that spans the full width; its letters
//      rise into place when the footer scrolls into view (GSAP ScrollTrigger).
//   3. A thin bottom bar: copyright + "Back to top".
// Contact details are the same ones the senior's footer / contact page use.
// -----------------------------------------------------------------------------

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const PAGES = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

const EMAIL = "info@letsdigitalmarketing.com";

const CONTACT = [
  { label: "WhatsApp", value: "+91 85100 04776", href: "https://wa.me/918510004776" },
  { label: "Call", value: "+91 85100 04776", href: "tel:+918510004776" },
  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
];

const SOCIAL = [
  { label: "LinkedIn", href: "https://in.linkedin.com/in/ldmsandeep" },
  { label: "Facebook", href: "https://www.facebook.com/sksingh0735/" },
  { label: "Lets Digital Marketing", href: "https://www.letsdigitalmarketing.com/" },
];

// Small column heading
function ColTitle({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 text-[11px] font-medium tracking-[0.16em] text-[#f5c400] uppercase">{children}</p>;
}

// Link with a yellow underline that grows from the left on hover
const linkClass =
  "bg-[linear-gradient(#f5c400,#f5c400)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[length:100%_1px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c400]";

export default function Footer() {
  const wordRef = useRef<HTMLParagraphElement>(null);

  // Letters of the big wordmark rise from below as the footer comes into view
  useEffect(() => {
    const el = wordRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll("[data-letter]"), {
        yPercent: 100,
        duration: 1,
        ease: "power4.out",
        stagger: 0.035,
        scrollTrigger: { trigger: el, start: "top 95%" },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <footer className="bg-[#0b0a08] text-[#f4f1ea]">
      <div className="mx-auto w-full max-w-[2400px] px-4 pt-2 sm:px-8">
        {/* ---- 1. Four columns ---- */}
        <div className="grid gap-8 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr]">
          <div>
            <ColTitle>Sandeep Singh</ColTitle>
            <p className="max-w-[24rem] text-[15px] leading-relaxed text-white/65">
              Founder &amp; CEO of Lets Digital Marketing and Fusion Viral. Strategy, branding, websites, events and
              production from one team in New Delhi.
            </p>
          </div>

          <nav aria-label="Footer">
            <ColTitle>Pages</ColTitle>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-[15px] sm:grid-cols-1">
              {PAGES.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className={linkClass}>
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <ColTitle>Contact</ColTitle>
            <ul className="space-y-2 text-[15px]">
              {CONTACT.map((item) => (
                <li key={item.label} className="flex gap-3">
                  <span className="w-20 shrink-0 text-white/45">{item.label}</span>
                  <a href={item.href} className={`${linkClass} break-all`}>
                    {item.value}
                  </a>
                </li>
              ))}
              <li className="flex gap-3">
                <span className="w-20 shrink-0 text-white/45">Office</span>
                <span className="text-white/80">E-44/A, Jawahar Park, Laxmi Nagar, New Delhi 110092</span>
              </li>
            </ul>
          </div>

          <div>
            <ColTitle>Follow</ColTitle>
            <ul className="space-y-2 text-[15px]">
              {SOCIAL.map((item) => (
                <li key={item.label}>
                  <a href={item.href} target="_blank" rel="noreferrer" className={linkClass}>
                    {item.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ---- 2. Giant wordmark (decorative, the name is already in column 1) ---- */}
        <p
          ref={wordRef}
          aria-hidden="true"
          className="mt-8 flex justify-between overflow-hidden pb-[0.02em] text-[clamp(2.6rem,12.4vw,20rem)] leading-[0.8] font-semibold tracking-[-0.06em] whitespace-nowrap select-none"
        >
          {["SANDEEP", "SINGH"].map((word, wordIndex) => (
            <span key={word} className={`flex ${wordIndex === 1 ? "text-[#f5c400]" : ""}`}>
              {word.split("").map((letter, index) => (
                <span key={index} data-letter className="inline-block">
                  {letter}
                </span>
              ))}
            </span>
          ))}
        </p>

        {/* ---- 3. Bottom bar ---- */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-4 pr-16 sm:pr-20 text-[13px] text-white/55">
          <p>© 2026 Sandeep Singh. All rights reserved.</p>
          <button
            type="button"
            // SmoothScroll (Lenis) handles this event; without Lenis (reduced motion) jump straight up
            onClick={() => {
              window.dispatchEvent(new Event("app:scroll-top"));
              if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) window.scrollTo(0, 0);
            }}
            className={`${linkClass} cursor-pointer text-[#f4f1ea]`}
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
