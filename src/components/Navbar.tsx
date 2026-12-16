"use client";

// -----------------------------------------------------------------------------
// NAVBAR — floating "island" in the home page theme (ink, paper, yellow,
// Geist only). Always visible, never hides.
//   Left:   yellow monogram + name + small role line.
//   Centre: links; the active one sits on a yellow pill that slides between
//           links (framer-motion layoutId). Senior's gallery photo-fan kept.
//   Right:  live New Delhi time (desktop) + yellow "Let's talk" pill.
//   Bottom edge: thin yellow line that fills as you scroll the page.
// The island turns more solid once the page is scrolled.
// Phones: menu button opens a dropdown panel under the island.
// -----------------------------------------------------------------------------

import { useEffect, useState } from "react";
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
            className={`relative flex cursor-pointer items-center rounded-full text-[14px] font-medium tracking-[-0.01em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c400] ${
              stacked ? "h-12 w-full px-4 text-[17px]" : "h-9 justify-center px-4"
            } ${isActive ? "text-[#0b0a08]" : "text-[#f4f1ea]/75 hover:text-[#f4f1ea]"} ${
              item.id === "gallery" ? "group/gallery hover:z-20 focus-visible:z-20 active:z-20" : ""
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 rounded-full bg-[#f5c400]"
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

// Current time in New Delhi, updated every 30 s (empty until mounted, so the
// server HTML and the first client render match).
function useDelhiTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata" }).format(new Date());
    setTime(format());
    const id = window.setInterval(() => setTime(format()), 30_000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = NAV_ITEMS.find((item) => item.href === pathname)?.id ?? "";
  const time = useDelhiTime();

  // Page scroll progress (0 → 1), smoothed, drives the yellow line
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  // More solid background once the page has moved
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function select() {
    setOpen(false);
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-2 pt-2 sm:px-4">
        {/* The island: same max width as the page sections */}
        <div
          className={`relative mx-auto w-full max-w-[2400px] overflow-hidden rounded-[1.4rem] text-[#f4f1ea] ring-1 backdrop-blur-xl transition-[background-color,box-shadow] duration-500 ${
            scrolled || open
              ? "bg-[#0b0a08]/92 shadow-[0_12px_40px_rgba(0,0,0,0.35)] ring-white/12"
              : "bg-[#0b0a08]/60 ring-white/8"
          }`}
        >
          <div className="grid h-14 grid-cols-[1fr_auto] items-center gap-4 pr-2 pl-2 lg:grid-cols-[1fr_auto_1fr]">
            {/* Monogram + name */}
            <Link
              href="/"
              onClick={select}
              className="group flex w-fit items-center gap-3 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c400]"
            >
              <span className="grid size-10 place-items-center rounded-full bg-[#f5c400] text-[14px] font-bold tracking-[-0.04em] text-[#0b0a08] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:rotate-[-12deg]">
                SS
              </span>
              <span className="leading-tight">
                <span className="block text-[15px] font-semibold tracking-[-0.02em]">Sandeep Singh</span>
                <span className="block text-[11px] tracking-[0.04em] text-white/50">Founder &amp; CEO, LDM</span>
              </span>
            </Link>

            {/* Desktop links */}
            <nav aria-label="Primary" className="hidden items-center gap-1 rounded-full bg-white/[0.06] p-1 ring-1 ring-white/10 lg:flex">
              <NavLinks active={active} onSelect={select} layoutId="nav-active-desktop" />
            </nav>

            <div className="flex items-center justify-end gap-3">
              {/* Local time: a small live detail */}
              <span className="hidden items-center gap-2 text-[12px] text-white/55 tabular-nums xl:flex">
                <span className="relative flex size-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-[#f5c400]/60" />
                  <span className="relative size-2 rounded-full bg-[#f5c400]" />
                </span>
                New Delhi {time}
              </span>

              <Link
                href="/contact"
                onClick={select}
                className="group hidden h-10 items-center gap-2 rounded-full bg-[#f5c400] pr-1 pl-5 text-[14px] font-semibold text-[#0b0a08] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.97] sm:inline-flex"
              >
                Let&apos;s talk
                <span
                  aria-hidden="true"
                  className="grid size-8 place-items-center rounded-full bg-[#0b0a08] text-[#f5c400] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-rotate-45"
                >
                  →
                </span>
              </Link>

              {/* Phone menu button: two lines that turn into an X */}
              <button
                type="button"
                className="relative grid size-10 place-items-center rounded-full bg-white/10 lg:hidden"
                aria-expanded={open}
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen((value) => !value)}
              >
                <span className={`absolute h-[1.5px] w-4 bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3px]"}`} />
                <span className={`absolute h-[1.5px] w-4 bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3px]"}`} />
              </button>
            </div>
          </div>

          {/* Phone dropdown */}
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
                className="overflow-hidden border-t border-white/10 lg:hidden"
              >
                <nav aria-label="Primary" className="flex flex-col gap-1 p-2">
                  <NavLinks active={active} onSelect={select} stacked layoutId="nav-active-mobile" />
                  <Link
                    href="/contact"
                    onClick={select}
                    className="mt-1 flex h-12 items-center justify-center rounded-full bg-[#f5c400] text-[15px] font-semibold text-[#0b0a08] sm:hidden"
                  >
                    Let&apos;s talk →
                  </Link>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Scroll progress line along the bottom edge */}
          <motion.span
            aria-hidden="true"
            style={{ scaleX: progress }}
            className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#f5c400]"
          />
        </div>
      </header>
      {/* Spacer so page content starts below the fixed island */}
      <div className="h-[var(--navbar-offset)] shrink-0" aria-hidden="true" />
    </>
  );
}
