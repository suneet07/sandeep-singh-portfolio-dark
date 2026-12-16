// -----------------------------------------------------------------------------
// GALLERY PAGE — saari real photos (data/gallery.ts), dark theme.
// Header: title + count + filter chips. Photos: masonry columns (portrait +
// landscape mix bina gaps ke). Filter + lightbox wala part GalleryGrid mein hai.
// -----------------------------------------------------------------------------

import type { Metadata } from "next";
import GalleryGrid from "@/components/GalleryGrid";
import { gallery } from "@/data/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Awards, summits and Lets Digital Marketing moments with Sandeep Singh.",
};

export default function GalleryPage() {
  return (
    <main className="flex-1 bg-[#0b0a08] px-4 pt-[calc(var(--navbar-offset)+1rem)] pb-12 text-[#f4f1ea] sm:px-8">
      <div className="mx-auto w-full max-w-[2400px]">
        <GalleryGrid photos={gallery} theme="dark" />
      </div>
    </main>
  );
}
