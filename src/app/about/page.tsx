import { cormorantGaramond as aboutSerif } from "@/app/fonts";
import Image from "next/image";
import portrait from "../../../public/about-sandeep-cutout.webp";
import ldmLogo from "../../../public/ldm-logo.webp";
import fusionViralLogo from "../../../public/fusionviral-logo.webp";
import ScrollReveals from "./ScrollReveals";
import "./about-banner.css";

const services = [
  { label: "Strategy", symbol: "◎", color: "bg-indigo-600 text-white", separator: " " },
  { label: "Branding", symbol: "✦", color: "bg-pink-600 text-white", separator: " " },
  { label: "Digital Growth", symbol: "↗", color: "bg-emerald-700 text-white", separator: " " },
  { label: "Websites", symbol: "⌘", color: "bg-blue-600 text-white", separator: " ", href: "https://www.letsdigitalmarketing.com/" },
  { label: "Events", symbol: "✷", color: "bg-violet-600 text-white", separator: " and " },
  { label: "Production", symbol: "▶", color: "bg-amber-300 text-amber-950", separator: "" },
];

function HoverCue() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute bottom-full left-1/2 mb-1 hidden -translate-x-6 items-start gap-1 whitespace-nowrap text-neutral-600 group-hover/profile:opacity-0 group-focus-visible/profile:opacity-0 [@media(hover:hover)]:flex"
    >
      <span className="relative mt-2 block h-5 w-8 -rotate-[30deg] rounded-t-full border-t border-neutral-500">
        <span className="absolute top-[6px] left-0 size-2 -rotate-12 border-b border-l border-neutral-500" />
      </span>
      <span
        className="-rotate-[10deg] text-[0.8rem] leading-none font-semibold tracking-normal italic"
        style={{ fontFamily: '"Segoe Print", "Bradley Hand", cursive' }}
      >
        hover here
      </span>
    </span>
  );
}

export default function AboutPage() {
  return (
    <ScrollReveals>
      <section aria-labelledby="about-banner-heading" className="about-banner">
        <div className="about-banner-inner">
          <p className={`${aboutSerif.className} about-banner-greeting`} aria-hidden="true">
            <span data-banner-reveal>Hey,</span>{" "}
            <span data-banner-reveal>there.</span>
          </p>
          <div className="about-banner-portrait">
            <Image
              src={portrait}
              alt="Sandeep Singh in a black suit and blue glasses"
              sizes="(min-width: 1150px) 460px, (min-width: 640px) 40vw, 70vw"
              loading="eager"
            />
          </div>
          <div className="absolute inset-x-[2%] bottom-[7%] z-10 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 sm:bottom-[12%] sm:grid-cols-[29%_1fr_25%]">
            <h1 id="about-banner-heading" data-banner-reveal>
              <Image
                src="/sandeep-signature.webp"
                alt="Sandeep Singh"
                width={480}
                height={115}
                sizes="(max-width: 639px) 190px, 340px"
                className="block h-auto w-full max-w-[190px] brightness-0 sm:max-w-[340px]"
              />
            </h1>
            <p className="flex w-[min(42vw,10rem)] flex-col items-center gap-1.5 justify-self-end text-center sm:col-start-3 sm:w-full sm:max-w-[17rem]">
              <strong className="text-[clamp(0.65rem,1.6vw,1.25rem)] leading-tight font-extrabold uppercase">
                Founder &amp; CEO
              </strong>
              <span className="grid w-full grid-cols-[minmax(0,4fr)_minmax(0,5fr)] items-center gap-2 sm:gap-3">
                <Image
                  src={ldmLogo}
                  alt="Lets Digital Marketing"
                  sizes="(max-width: 639px) 68px, 116px"
                  className="block h-auto w-full"
                />
                <Image
                  src={fusionViralLogo}
                  alt="Fusion Viral"
                  sizes="(max-width: 639px) 85px, 145px"
                  className="block h-auto w-full -translate-y-[25%]"
                />
              </span>
            </p>
          </div>
        </div>
      </section>
      <section
        aria-labelledby="about-heading"
        className={`${aboutSerif.className} bg-[#f5f2ed] px-4 py-16 text-center text-[#171410] sm:px-10 sm:py-24`}
      >
        <h2
          id="about-heading"
          data-scroll-reveal
          className="flex items-center justify-center gap-2 text-[clamp(2.5rem,6vw,5rem)] leading-none font-light tracking-tight focus-within:opacity-100! sm:gap-3"
        >
          <span>Sandeep Singh</span>
          <a
            href="https://in.linkedin.com/in/ldmsandeep"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Sandeep Singh on LinkedIn (opens in a new tab)"
            className="group/profile relative z-10 grid size-8 shrink-0 place-items-center rounded-full border border-black/15 bg-white font-sans text-xl leading-none text-neutral-700 hover:border-[#0a66c2] hover:text-[#0a66c2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0a66c2] sm:size-10"
          >
            <span aria-hidden="true">✦</span>
            <HoverCue />
            <span
              aria-hidden="true"
              className="invisible absolute right-0 bottom-full z-20 w-64 max-w-[calc(100vw-2rem)] pb-3 text-left font-sans text-sm leading-normal font-normal tracking-normal text-neutral-900 opacity-0 group-hover/profile:visible group-hover/profile:opacity-100 group-focus-visible/profile:visible group-focus-visible/profile:opacity-100 motion-safe:translate-y-2 motion-safe:transition-[opacity,translate] motion-safe:duration-200 motion-safe:group-hover/profile:translate-y-0 motion-safe:group-focus-visible/profile:translate-y-0"
            >
              <span className="flex items-center gap-3 rounded-2xl border border-black/10 bg-white p-4 shadow-xl">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#0a66c2] text-xl font-bold text-white">
                  in
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold">Sandeep Singh</span>
                  <span className="block text-xs text-neutral-600">
                    View LinkedIn profile ↗
                  </span>
                </span>
              </span>
            </span>
          </a>
        </h2>
        <p data-scroll-reveal className="mx-auto mt-6 max-w-[55rem] text-[clamp(1.5rem,4vw,3.5rem)] leading-[1.5] font-semibold tracking-tight text-balance focus-within:opacity-100!">
          {services.map(({ label, symbol, color, separator, href }) => {
            const Pill = href ? "a" : "span";

            return (
            <span key={label}>
              <Pill
                href={href}
                aria-label={href ? "Websites — Lets Digital Marketing" : undefined}
                className="group/profile relative inline-flex items-center gap-[0.24em] whitespace-nowrap rounded-full border border-black/10 bg-white py-[0.1em] pr-[0.42em] pl-[0.12em] align-middle leading-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
              >
                <span
                  className={`${color} relative grid size-[1.55em] shrink-0 place-items-center rounded-full font-sans text-[0.59em] leading-none`}
                >
                  <span aria-hidden="true">{symbol}</span>
                  {href && <HoverCue />}
                </span>
                {label}
                {href && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none invisible absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 rounded-xl border border-black/10 bg-white px-3 py-2 font-sans text-sm leading-normal font-medium tracking-normal text-neutral-900 opacity-0 shadow-lg group-hover/profile:visible group-hover/profile:opacity-100 group-focus-visible/profile:visible group-focus-visible/profile:opacity-100 motion-safe:transition-opacity"
                  >
                    Lets Digital Marketing ↗
                  </span>
                )}
              </Pill>
              {separator}
            </span>
            );
          })}
        </p>
        <p data-scroll-reveal className="mx-auto mt-9 max-w-[56rem] text-[clamp(1.625rem,3.3vw,2.625rem)] leading-[1.05] font-light tracking-tight text-balance text-[#171410]">
          Sandeep Singh is the Founder &amp; CEO of Lets Digital Marketing, a
          digital agency focused on building brands and accelerating business
          growth. With a passion for strategy, creativity, and technology, he
          leads a team delivering impactful solutions across digital marketing,
          SEO, web development, and online advertising.
        </p>
      </section>
    </ScrollReveals>
  );
}
