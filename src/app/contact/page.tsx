import type { Metadata } from "next";
import ContactForm from "@/components/contact/contact-form";
import TestimonialCarousel from "@/components/contact/testimonial-carousel";
import ContactBannerArtwork from "./ContactBannerArtwork";
import ContactLocation from "./ContactLocation";

export const metadata: Metadata = {
  title: "Contact Us | Sandeep Singh",
  description: "Get in touch with Sandeep Singh and Lets Digital Marketing.",
};

export default function ContactPage() {
  return (
    <main className="flex-1 bg-[#fffdfa] text-[#191511]">
      <section
        aria-labelledby="contact-heading"
        className="relative isolate -mt-[var(--navbar-offset)] overflow-hidden bg-[#fffdfa] bg-[radial-gradient(ellipse_at_50%_45%,#ffe0a3_0%,#fff0ce_44%,transparent_76%)] px-5 pt-[var(--navbar-offset)] text-[#191511] sm:px-8"
      >
        <div className="mx-auto grid min-h-[clamp(20rem,42vw,33rem)] max-w-[76rem] items-center gap-4 py-8 text-center md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-8 md:py-10 md:text-left">
          <h1 id="contact-heading" className="font-serif text-[clamp(3.5rem,7.5vw,7.5rem)] leading-[0.95] font-normal tracking-tight italic">
            Contact Us
          </h1>
          <ContactBannerArtwork />
        </div>
      </section>
      <section aria-labelledby="contact-form-heading" className="px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-[76rem] items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-[clamp(3rem,7vw,7rem)]">
          <TestimonialCarousel />
          <div className="mx-auto w-full max-w-[29rem] lg:mx-0">
            <h2 id="contact-form-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Get in touch
            </h2>
            <p className="mt-4 max-w-[26rem] text-sm leading-relaxed text-neutral-600">
              Tell us what you’re working on and how Lets Digital Marketing can help.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>
      <ContactLocation />
    </main>
  );
}
