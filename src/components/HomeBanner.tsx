import Image from "next/image";

const focus = [
  "Strategy",
  "Branding",
  "Digital growth",
  "Websites",
  "Events",
  "Production",
];

export default function HomeBanner() {
  return (
    <section
      aria-labelledby="home-heading"
      className="relative overflow-hidden bg-[#f4f1ea] text-[#1c1915]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(62,48,34,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(62,48,34,0.08)_1px,transparent_1px)] [background-size:32px_32px]"
      />

      <div className="relative mx-auto grid max-w-[1180px] gap-10 px-4 py-10 sm:px-8 sm:py-14 lg:grid-cols-[minmax(17rem,0.86fr)_minmax(0,1.14fr)] lg:items-start lg:gap-12 lg:py-16">
        <div className="relative mx-auto w-full max-w-[430px] lg:mx-0">
          <Image
            src="/home-sandeep-hd.webp"
            alt="Sandeep Singh"
            width={653}
            height={1831}
            priority
            sizes="(min-width: 1024px) 280px, 70vw"
            className="mx-auto h-[min(70vh,640px)] w-auto"
          />
          <p className="relative z-20 mt-4 inline-block -rotate-6 border-2 border-[#1c1915] bg-[#f4f1ea] px-2.5 py-1 text-[11px] font-bold tracking-[0.16em]">
            FOUNDER &amp; CEO
          </p>
          <Image
            src="/sandeep-signature.webp"
            alt=""
            width={480}
            height={115}
            className="relative z-10 mt-5 h-auto w-40 brightness-0 sm:w-48"
          />
        </div>

        <div className="min-w-0">
          <div className="mb-5 flex justify-end">
            <p className="rotate-3 border border-[#1c1915] px-2 py-1 text-center text-[10px] leading-tight font-bold tracking-[0.16em]">
              FOUNDER
              <span className="mt-1 block border-t border-[#1c1915] pt-1 tracking-[0.2em]">
                &amp; CEO
              </span>
            </p>
          </div>

          <h1
            id="home-heading"
            className="max-w-[14ch] text-[clamp(2.7rem,6vw,4.8rem)] leading-[0.92] font-extrabold tracking-[-0.045em]"
          >
            Hello, I&apos;m{" "}
            <span className="text-[#e10600]">Sandeep Singh</span>
          </h1>

          <div className="mt-6 max-w-[38rem] space-y-4 text-[15px] leading-relaxed text-[#2a261f] sm:text-base">
            <p>
              Sandeep Singh is the Founder &amp; CEO of Lets Digital Marketing, a
              digital agency focused on building brands and accelerating business
              growth.
            </p>
            <p>
              With a passion for strategy, creativity, and technology, he leads a
              team delivering impactful solutions across digital marketing, SEO,
              web development, and online advertising.
            </p>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <h2 className="text-xl font-bold tracking-tight">Work</h2>
              <ul className="mt-4 space-y-4">
                <li>
                  <p className="text-sm font-bold text-[#128a3e]">Lets Digital Marketing</p>
                  <p className="text-sm leading-snug">Founder &amp; CEO</p>
                  <a
                    href="https://www.letsdigitalmarketing.com/"
                    className="text-sm underline decoration-[#1c1915]/30 underline-offset-4 hover:decoration-[#1c1915]"
                  >
                    letsdigitalmarketing.com
                  </a>
                </li>
                <li>
                  <p className="text-sm font-bold text-[#128a3e]">Fusion Viral</p>
                  <p className="text-sm leading-snug">Founder &amp; CEO</p>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold tracking-tight">Focus</h2>
              <ul className="mt-4 space-y-1.5 text-sm leading-snug">
                {focus.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="text-[#128a3e]">
                      →
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
