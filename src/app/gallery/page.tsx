import type { Metadata } from "next";
import Image from "next/image";
import { galleryPhotos } from "@/data/gallery";

export const metadata: Metadata = {
  title: "Gallery",
};

export default function GalleryPage() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-16 sm:px-8 sm:py-24">
      <h1 className="mb-8 text-4xl font-semibold tracking-tight sm:text-6xl">Gallery</h1>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
        {galleryPhotos.map((photo, index) => (
          <li key={photo} className="relative aspect-square overflow-hidden rounded-2xl bg-neutral-900">
            <Image
              src={photo}
              alt={`Portrait ${index + 1}`}
              fill
              sizes="(min-width: 1024px) 310px, (min-width: 640px) 33vw, 50vw"
              className="object-cover"
            />
          </li>
        ))}
      </ul>
    </main>
  );
}
