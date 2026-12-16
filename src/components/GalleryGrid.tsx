"use client";

// -----------------------------------------------------------------------------
// GALLERY GRID — filter chips + masonry photos + lightbox.
//   theme="dark"  → ink background, yellow accents (main design)
//   theme="light" → off-white background, orange accents (coach design)
// Masonry = CSS columns: har photo apni asli shape mein, beech mein koi khali jagah nahi.
// Photo pe click → full-screen lightbox (Esc / arrow keys / click outside se band).
// -----------------------------------------------------------------------------

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { GalleryPhoto } from "@/data/gallery";

const FILTERS = ["All", "Award", "Event", "LDM"] as const;
type Filter = (typeof FILTERS)[number];

// Dono themes ke colours ek jagah
const THEMES = {
  dark: {
    muted: "text-white/55",
    chip: "border-white/15 text-white/70 hover:border-white/40",
    chipOn: "border-[#f5c400] bg-[#f5c400] text-[#0b0a08]",
    tag: "bg-[#f5c400] text-[#0b0a08]",
    tile: "bg-white/5",
    accent: "text-[#f5c400]",
  },
  light: {
    muted: "text-[#141414]/55",
    chip: "border-[#141414]/15 text-[#141414]/70 hover:border-[#141414]/40",
    chipOn: "border-transparent bg-[linear-gradient(100deg,#ff7a50,#ff3d1f)] text-white",
    tag: "bg-white text-[#141414]",
    tile: "bg-[#141414]/5",
    accent: "bg-[linear-gradient(100deg,#ff7a50,#ff3d1f)] bg-clip-text text-transparent",
  },
};

export default function GalleryGrid({ photos, theme }: { photos: GalleryPhoto[]; theme: "dark" | "light" }) {
  const t = THEMES[theme];
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<number | null>(null); // lightbox mein kaunsi photo (shown list ka index)

  const shown = filter === "All" ? photos : photos.filter((photo) => photo.tag === filter);

  // Lightbox: next / previous (list ke end pe wapas start)
  const step = useCallback(
    (by: number) => setOpen((current) => (current === null ? null : (current + by + shown.length) % shown.length)),
    [shown.length],
  );

  // Keyboard: Esc band, arrows se aage/peeche
  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  const current = open === null ? null : shown[open];

  return (
    <>
      {/* ---- Header: title left, filters right ---- */}
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className={`text-[11px] tracking-[0.18em] uppercase ${t.muted}`}>
            {photos.length} photos · from @ldmsandeep
          </p>
          <h1 className="mt-2 text-[clamp(2.8rem,7vw,6.5rem)] leading-[0.88] font-semibold tracking-[-0.06em]">
            The <span className={t.accent}>gallery</span>
          </h1>
        </div>
        <div role="group" aria-label="Filter photos" className="flex flex-wrap gap-2">
          {FILTERS.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
              className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-colors ${filter === name ? t.chipOn : t.chip}`}
            >
              {name === "All" ? "All" : name === "LDM" ? "LDM" : `${name}s`}
            </button>
          ))}
        </div>
      </div>

      {/* ---- Masonry ---- */}
      <ul className="mt-6 columns-2 gap-2 sm:gap-3 md:columns-3 xl:columns-4 2xl:columns-5">
        {shown.map((photo, index) => (
          <li key={photo.src} className="mb-2 break-inside-avoid sm:mb-3">
            <button
              type="button"
              onClick={() => setOpen(index)}
              aria-label={`Open photo: ${photo.caption}`}
              className={`group relative block w-full overflow-hidden rounded-2xl ${t.tile}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.w}
                height={photo.h}
                sizes="(min-width: 1536px) 20vw, (min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
                className="h-auto w-full transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.04]"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/75 to-transparent p-3 pt-10 text-left text-white">
                <span className="text-[12px] leading-snug font-medium sm:text-[13px]">{photo.caption}</span>
                <span className={`hidden shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-[0.12em] uppercase sm:block ${t.tag}`}>
                  {photo.tag}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* ---- Lightbox ---- */}
      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
          onClick={() => setOpen(null)}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-4 bg-black/90 p-4 backdrop-blur-sm"
        >
          <Image
            src={current.src}
            alt={current.alt}
            width={current.w}
            height={current.h}
            sizes="90vw"
            onClick={(event) => event.stopPropagation()}
            className="max-h-[80svh] w-auto max-w-full rounded-xl object-contain"
          />
          <div onClick={(event) => event.stopPropagation()} className="flex w-full max-w-3xl items-center justify-between gap-4 text-white">
            <button type="button" onClick={() => step(-1)} className="rounded-full border border-white/25 px-4 py-2 text-sm hover:border-white/60">
              ← Prev
            </button>
            <p className="text-center text-sm text-white/80">{current.caption}</p>
            <button type="button" onClick={() => step(1)} className="rounded-full border border-white/25 px-4 py-2 text-sm hover:border-white/60">
              Next →
            </button>
          </div>
          <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="absolute top-4 right-4 rounded-full border border-white/25 px-3 py-1.5 text-sm text-white hover:border-white/60">
            Close ✕
          </button>
        </div>
      )}
    </>
  );
}
