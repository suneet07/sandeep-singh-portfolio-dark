// -----------------------------------------------------------------------------
// MOMENTS — real photos from Sandeep's Instagram (awards, summits, LDM).
// Desktop: one screen tall bento (1 big photo + 5 smaller), no empty space.
// Mobile: 2-column grid. Photos + captions come from data/gallery.ts.
// Hover pe photo thoda zoom hota hai aur caption upar slide hota hai.
// -----------------------------------------------------------------------------

import Image from "next/image";
import { gallery } from "@/data/gallery";
import Eyebrow from "./Eyebrow";
import PillButton from "./PillButton";

// Home pe sirf ye 6 photos (order = bento ki position)
const picks = [0, 1, 5, 7, 4, 2].map((index) => gallery[index]);

// Bento placement: pehli photo badi (2x2), baaki chhoti
const CELL = [
  "col-span-2 row-span-2 lg:col-span-2 lg:row-span-2",
  "lg:col-span-2",
  "",
  "",
  "lg:col-span-2",
  "col-span-2 lg:col-span-2",
];

export default function MomentsGrid() {
  return (
    <section aria-labelledby="moments-heading" className="px-4 py-12 sm:px-8 md:py-16 lg:flex lg:h-[calc(100svh-var(--navbar-offset))] lg:min-h-[34rem] lg:flex-col lg:py-8">
      <div className="mx-auto flex w-full max-w-[2400px] flex-wrap items-end justify-between gap-6">
        <div>
          <Eyebrow index="04">On the record</Eyebrow>
          <h2 id="moments-heading" data-reveal className="mt-4 text-[clamp(2.4rem,5vw,5rem)] leading-[0.92] font-semibold tracking-[-0.06em]">
            Stages, awards <span className="accent-mark">&amp; rooms</span> I&apos;ve been in
          </h2>
        </div>
        <PillButton href="/gallery" tone="dark">
          See the full gallery
        </PillButton>
      </div>

      {/* Bento: mobile 2 cols, desktop 6 cols x 2 rows filling the rest of the screen */}
      <ul data-reveal-stagger className="mx-auto mt-6 grid w-full max-w-[2400px] auto-rows-[44vw] grid-cols-2 gap-2 sm:auto-rows-[30vw] lg:mt-6 lg:min-h-0 lg:flex-1 lg:auto-rows-auto lg:grid-cols-6 lg:grid-rows-2 lg:gap-3">
        {picks.map((photo, index) => (
          <li key={photo.src} className={`group relative overflow-hidden rounded-2xl bg-[#0b0a08] ${CELL[index]}`}>
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes={index === 0 ? "(min-width: 1024px) 34vw, 100vw" : "(min-width: 1024px) 34vw, 50vw"}
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.04]"
            />
            {/* Neeche dark gradient + caption, taaki text har photo pe padha jaa sake */}
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/75 to-transparent p-3 pt-10 text-white sm:p-4 sm:pt-12">
              <p className="text-[12px] leading-snug font-medium sm:text-[14px]">{photo.caption}</p>
              <span className="hidden shrink-0 rounded-full bg-[#f5c400] px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#0b0a08] uppercase sm:block">
                {photo.tag}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
