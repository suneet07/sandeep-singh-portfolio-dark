// -----------------------------------------------------------------------------
// ABOUT · CLOSING BAND — one line + two buttons, on yellow. Short on purpose.
// -----------------------------------------------------------------------------

import PillButton from "../home/PillButton";

export default function AboutCta() {
  return (
    <section aria-labelledby="about-cta-heading" className="bg-[#f5c400] px-4 py-10 text-[#0b0a08] sm:px-8 md:py-12">
      <div className="mx-auto flex w-full max-w-[2400px] flex-wrap items-center justify-between gap-6">
        <h2 id="about-cta-heading" data-reveal className="text-[clamp(2.2rem,5vw,5.5rem)] leading-[0.9] font-semibold tracking-[-0.06em]">
          Got a brand to build?
        </h2>
        <div data-reveal className="flex flex-wrap gap-3">
          <PillButton href="/contact" tone="dark">
            Start a project
          </PillButton>
          <PillButton href="https://wa.me/918510004776" tone="light">
            WhatsApp him
          </PillButton>
        </div>
      </div>
    </section>
  );
}
