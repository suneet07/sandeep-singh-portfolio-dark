"use client";

import Image from "next/image";
import { Cormorant_Garamond } from "next/font/google";
import { motion, useReducedMotion } from "framer-motion";

const quoteSerif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});

export type TestimonialSegment = {
  text: string;
  highlight?: boolean;
};

export type Testimonial = {
  id: string;
  name: string;
  designation: string;
  image: string;
  imageAlt: string;
  quote: TestimonialSegment[];
};

type TestimonialSectionProps = {
  testimonial: Testimonial;
  className?: string;
};

function reveal(
  reduce: boolean | null,
  y: number,
  duration: number,
  delay: number,
) {
  if (reduce) {
    return { initial: false as const };
  }

  return {
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.35 },
    transition: { duration, delay, ease: "easeOut" as const },
  };
}

export default function TestimonialSection({
  testimonial,
  className = "",
}: TestimonialSectionProps) {
  const reduce = useReducedMotion();

  return (
    <section
      className={`bg-[#F7F0EB] px-5 py-16 font-sans text-[#050C26] sm:px-8 sm:py-20 lg:px-12 lg:py-[100px] ${className}`}
      aria-labelledby={`testimonial-${testimonial.id}`}
    >
      <div className="relative mx-auto w-full max-w-[1080px] lg:min-h-[360px]">
        <motion.figure
          className="relative z-0 h-[220px] w-[190px] overflow-hidden rounded-[18px] sm:h-[250px] sm:w-[220px] lg:absolute lg:top-1 lg:left-0 lg:h-[300px] lg:w-[280px] lg:rounded-[20px]"
          {...reveal(reduce, 35, 0.7, 0)}
        >
          <Image
            src={testimonial.image}
            alt={testimonial.imageAlt}
            fill
            sizes="(min-width: 1024px) 280px, 220px"
            className="object-cover object-center"
          />
        </motion.figure>

        <motion.blockquote
          className={`relative z-10 -mt-8 ml-12 rounded-[20px] bg-white px-5 pt-24 pb-6 sm:-mt-10 sm:ml-16 sm:px-7 sm:pt-20 lg:absolute lg:top-0 lg:right-0 lg:left-[168px] lg:mt-0 lg:ml-0 lg:rounded-[22px] lg:px-8 lg:py-7 ${quoteSerif.className}`}
          {...reveal(reduce, 35, 0.85, 0.12)}
        >
          <p
            id={`testimonial-${testimonial.id}`}
            className="text-[21px] leading-[1.32] tracking-[-0.02em] text-[#050C26] sm:text-[25px] lg:text-[28px] lg:leading-[1.34]"
          >
            {testimonial.quote.map((segment, index) =>
              segment.highlight ? (
                <mark
                  key={`${testimonial.id}-${index}`}
                  className="box-decoration-clone rounded-[8px] bg-[#5934FF] px-[0.28em] py-[0.04em] text-white"
                >
                  {segment.text}
                </mark>
              ) : (
                <span key={`${testimonial.id}-${index}`}>{segment.text}</span>
              ),
            )}
          </p>
        </motion.blockquote>

        <motion.figcaption
          className="absolute top-[150px] left-0 z-20 w-[158px] rounded-[18px] bg-white px-4 py-4 sm:top-[176px] sm:w-[176px] lg:top-[214px] lg:w-[186px] lg:rounded-[20px] lg:px-5 lg:py-[18px]"
          {...reveal(reduce, 25, 0.7, 0.25)}
        >
          <p className="text-[22px] leading-none font-normal tracking-[-0.03em] text-[#071328] lg:text-[26px]">
            {testimonial.name}
          </p>
          <p className="mt-1 text-[13px] leading-snug font-normal text-[#5934FF] lg:text-[14px]">
            {testimonial.designation}
          </p>
        </motion.figcaption>
      </div>
    </section>
  );
}
