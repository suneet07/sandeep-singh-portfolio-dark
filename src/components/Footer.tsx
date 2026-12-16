"use client";

// -----------------------------------------------------------------------------
// FOOTER — Prakritik wali alignment, but dark/yellow theme ke saath.
// Layout (desktop):
//   1. Poori width use karta hai (max-w-[2400px] + 6vw side padding) taaki wide
//      screens pe side me khaali patti na bache (client feedback: "doesnt fit fully").
//   2. Left: brand name (yellow) + bada do-line tagline.
//      Right of centre: link columns (Pages, Follow, Contact) with yellow
//      small-caps headings.
//   3. Patli line, phir bottom row: credit left, copyright centre,
//      pill "Back to top" button right.
// Mobile pe sab stack ho jata hai, bottom row bhi centre me aa jati hai.
// Contact details wahi hain jo contact page use karta hai.
// -----------------------------------------------------------------------------

import Link from "next/link";

const PAGES = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

const EMAIL = "info@letsdigitalmarketing.com";

const CONTACT = [
  { label: "WhatsApp +91 85100 04776", href: "https://wa.me/918510004776" },
  { label: "Call +91 85100 04776", href: "tel:+918510004776" },
  { label: EMAIL, href: `mailto:${EMAIL}` },
];

const SOCIAL = [
  { label: "LinkedIn", href: "https://in.linkedin.com/in/ldmsandeep" },
  { label: "Facebook", href: "https://www.facebook.com/sksingh0735/" },
  { label: "Lets Digital Marketing", href: "https://www.letsdigitalmarketing.com/" },
];

// Column heading — chhota, yellow, small caps (Prakritik ke gold headings jaisa)
function ColTitle({ children }: { children: React.ReactNode }) {
  return <p className="mb-4 text-[clamp(11px,0.65vw,13px)] font-semibold tracking-[0.16em] text-[#f5c400] uppercase">{children}</p>;
}

// Link: halka white, hover pe yellow underline left se grow hota hai
const linkClass =
  "text-white/75 bg-[linear-gradient(#f5c400,#f5c400)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size,color] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:text-white hover:bg-[length:100%_1px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c400]";

export default function Footer() {
  // Lenis (SmoothScroll) yeh event sunta hai; reduced motion me Lenis nahi hota to seedha jump
  const scrollTop = () => {
    window.dispatchEvent(new Event("app:scroll-top"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) window.scrollTo(0, 0);
  };

  return (
    <footer className="rounded-t-[2rem] border-t border-white/10 bg-[#0b0a08] text-[#f4f1ea]">
      <div className="mx-auto w-full max-w-[2400px] px-5 pt-10 sm:px-8 lg:px-[6vw] lg:pt-[clamp(3rem,4vw,5rem)]">
        {/* ---- 1. Brand + tagline (left) | link columns (right of centre) ---- */}
        <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <Link
              href="/"
              className="text-[clamp(1.6rem,1.8vw,2.6rem)] font-semibold tracking-[-0.03em] text-[#f5c400] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5c400]"
            >
              Sandeep Singh
            </Link>
            {/* Do-line tagline: pehli line bold, doosri light — Prakritik jaisa contrast */}
            <p className="mt-4 text-[clamp(1.6rem,2.9vw,4.4rem)] leading-[1.05] tracking-[-0.035em]">
              <span className="block font-semibold">Brands built to be seen.</span>
              <span className="block font-light text-white/70">Growth built to last.</span>
            </p>
            <p className="mt-4 max-w-[36rem] text-[clamp(14px,0.85vw,17px)] leading-relaxed text-white/50">
              Founder &amp; CEO of Lets Digital Marketing and Fusion Viral.{" "}
              {/* Address ek line me tootne na paye ("E-" / "44/A" split avoid) */}
              <span className="whitespace-nowrap">E-44/A, Jawahar Park,</span> Laxmi Nagar, New Delhi 110092.
            </p>
          </div>

          {/* Teen link columns right half me barabar phaile hue; mobile pe 2 + 1 grid */}
          <div className="grid grid-cols-2 gap-x-10 gap-y-8 text-[clamp(14px,0.85vw,17px)] sm:grid-cols-[1fr_1fr_auto] lg:gap-x-12">
            <nav aria-label="Footer">
              <ColTitle>Pages</ColTitle>
              <ul className="space-y-2.5">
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
              <ColTitle>Follow</ColTitle>
              <ul className="space-y-2.5">
                {SOCIAL.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} target="_blank" rel="noreferrer" className={linkClass}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <ColTitle>Contact</ColTitle>
              <ul className="space-y-2.5">
                {CONTACT.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className={`${linkClass} break-all`}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ---- 2. Patli line + bottom row (credit | copyright | back to top) ---- */}
        <div className="mt-10 grid items-center lg:mt-[clamp(2.5rem,3.5vw,4.5rem)] gap-4 border-t border-white/10 pt-5 pb-20 text-center sm:pb-5 text-[clamp(12.5px,0.75vw,15px)] text-white/50 sm:grid-cols-[1fr_auto_1fr] sm:text-left">
          <p>Lets Digital Marketing · Fusion Viral</p>
          <p className="sm:text-center">© 2026 Sandeep Singh. All rights reserved.</p>
          <div className="flex justify-center sm:justify-end">
            <button
              type="button"
              onClick={scrollTop}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 px-[1.2em] py-[0.65em] text-[clamp(12.5px,0.75vw,15px)] font-medium text-[#f4f1ea] transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-[#f5c400] hover:bg-[#f5c400] hover:text-[#0b0a08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c400] active:scale-[0.98]"
            >
              Back to top
              <span aria-hidden="true" className="transition-transform duration-500 group-hover:-translate-y-0.5">
                ↑
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
