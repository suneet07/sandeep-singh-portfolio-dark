"use client";

// -----------------------------------------------------------------------------
// NAVBAR — plain editorial bar (ink, Geist only). Always visible, never hides.
//   Left:   name as a text wordmark, role underneath in small caps.
//   Centre: text links; the active one gets a short yellow underline that
//           slides between links (framer-motion layoutId). No pills.
//           Senior's gallery photo-fan kept.
//   Right:  "Let's talk" as an underlined text link with an arrow.
//   Bottom edge: hairline border + thin yellow scroll-progress line.
// Phones: menu button opens a full-width list under the bar.
// -----------------------------------------------------------------------------

import { useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { galleryPhotos } from "@/data/gallery";

const GALLERY_FAN = [
  "group-hover/gallery:translate-x-[-27px] group-focus-visible/gallery:translate-x-[-27px] group-active/gallery:translate-x-[-27px] -rotate-[18deg]",
  "[--photo-top:calc(50%+8px)]",
  "group-hover/gallery:translate-x-7 group-focus-visible/gallery:translate-x-7 group-active/gallery:translate-x-7 rotate-[18deg]",
];

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "/" },
  { id: "about", label: "About", href: "/about" },
  { id: "gallery", label: "Gallery", href: "/gallery" },
  { id: "contact", label: "Contact Us", href: "/contact" },
];

function NavLinks({
  active,
  onSelect,
  stacked = false,
  layoutId,
}: {
  active: string;
  onSelect: () => void;
  stacked?: boolean;
  layoutId: string;
}) {
  return (
    <>
      {NAV_ITEMS.map((item) => {
        const isActive = active === item.id;

        return (
          <Link
            key={item.id}
            href={item.href}
            onClick={onSelect}
            aria-current={isActive ? "page" : undefined}
            className={`relative flex cursor-pointer items-center text-[14px] font-medium tracking-[-0.01em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c400] ${
              stacked ? "h-14 w-full border-b border-white/10 px-1 text-[20px] font-semibold tracking-[-0.03em]" : "h-full justify-center px-4"
            } ${isActive ? "text-[#f4f1ea]" : "text-[#f4f1ea]/55 hover:text-[#f4f1ea]"} ${
              item.id === "gallery" ? "group/gallery hover:z-20 focus-visible:z-20 active:z-20" : ""
            }`}
          >
            {isActive && (
              // Short yellow underline under the active link (slides between links)
              <motion.span
                layoutId={layoutId}
                className={`absolute h-[2px] bg-[#f5c400] ${stacked ? "bottom-[-1px] left-1 w-10" : "inset-x-4 bottom-0"}`}
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative z-10 inline-flex items-center">
              {item.id === "gallery" && (
                <span aria-hidden="true" className="pointer-events-none absolute inset-0">
                  {galleryPhotos.slice(0, 3).map((photo, index) => (
                    <Image
                      key={photo}
                      src={photo}
                      alt=""
                      width={40}
                      height={36}
                      className={`absolute left-1/2 top-[var(--photo-top,50%)] z-10 h-9 w-10 max-w-none -ml-5 -mt-4 scale-50 rounded-md border border-white/40 object-cover opacity-0 shadow-lg shadow-black/50 motion-safe:transition-all motion-safe:duration-300 motion-safe:ease-out group-hover/gallery:translate-y-5 group-hover/gallery:scale-100 group-hover/gallery:opacity-100 group-focus-visible/gallery:translate-y-5 group-focus-visible/gallery:scale-100 group-focus-visible/gallery:opacity-100 group-active/gallery:translate-y-5 group-active/gallery:scale-100 group-active/gallery:opacity-100 ${GALLERY_FAN[index]}`}
                    />
                  ))}
                </span>
              )}
              {item.label}
            </span>
          </Link>
        );
      })}
    </>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const active = NAV_ITEMS.find((item) => item.href === pathname)?.id ?? "";

  // Page scroll progress (0 → 1), smoothed, drives the thin yellow line
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  function select() {
    setOpen(false);
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0b0a08] text-[#f4f1ea]">
        <div className="mx-auto grid h-[var(--navbar-offset)] w-full max-w-[2400px] grid-cols-[1fr_auto] items-stretch gap-6 px-4 sm:px-8 lg:grid-cols-[1fr_auto_1fr]">
          {/* Home link: just his signature (name + role now live in the hero, bottom-right) */}
          <Link
            href="/"
            onClick={select}
            aria-label="Sandeep Singh, home"
            className="flex w-fit items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5c400]"
          >
            <Image src="/sandeep-signature.webp" alt="" width={480} height={115} priority className="h-8 w-auto brightness-0 invert transition-opacity hover:opacity-75" />
          </Link>

          {/* Desktop links */}
          <nav aria-label="Primary" className="hidden items-stretch lg:flex">
            <NavLinks active={active} onSelect={select} layoutId="nav-active-desktop" />
          </nav>

          <div className="flex items-center justify-end gap-5">
            {/* Text CTA: underline grows on hover, arrow nudges up-right */}
            <Link
              href="/contact"
              onClick={select}
              className="group relative hidden items-center gap-2 py-1 text-[14px] font-semibold sm:inline-flex"
            >
              Let&apos;s talk
              <span aria-hidden="true" className="text-[#f5c400] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-50 bg-[#f4f1ea]/40 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-x-100 group-hover:bg-[#f5c400]" />
            </Link>

            {/* Phone menu button: two lines that turn into an X */}
            <button
              type="button"
              className="relative grid size-10 place-items-center lg:hidden"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              <span className={`absolute h-[1.5px] w-5 bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3px]"}`} />
              <span className={`absolute h-[1.5px] w-5 bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3px]"}`} />
            </button>
          </div>
        </div>

        {/* Phone dropdown: big text list */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
              className="overflow-hidden border-t border-white/10 lg:hidden"
            >
              <nav aria-label="Primary" className="flex flex-col px-4 pb-4 sm:px-8">
                <NavLinks active={active} onSelect={select} stacked layoutId="nav-active-mobile" />
                <Link href="/contact" onClick={select} className="mt-4 text-[15px] font-semibold text-[#f5c400] sm:hidden">
                  Let&apos;s talk ↗
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll progress line along the bottom edge */}
        <motion.span
          aria-hidden="true"
          style={{ scaleX: progress }}
          className="absolute inset-x-0 -bottom-px h-px origin-left bg-[#f5c400]"
        />
      </header>
      {/* Spacer so page content starts below the fixed bar */}
      <div className="h-[var(--navbar-offset)] shrink-0" aria-hidden="true" />
    </>
  );
}
