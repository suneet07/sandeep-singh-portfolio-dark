import Image from "next/image";
import contactBanner from "../../../public/contact-banner-transparent.webp";

export default function ContactBannerArtwork() {
  return (
    <picture className="relative mx-auto block aspect-[4/3] w-full max-w-sm md:max-w-none">
      <source media="(prefers-reduced-motion: reduce)" srcSet="/contact-banner-still.webp" />
      <Image src={contactBanner} alt="" fill loading="eager" unoptimized className="object-contain" />
    </picture>
  );
}
