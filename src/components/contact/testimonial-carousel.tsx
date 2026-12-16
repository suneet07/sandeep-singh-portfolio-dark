"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { testimonials } from "./testimonials";

const AnimatedShader = dynamic(() => import("./animated-shader"), { ssr: false });

export default function TestimonialCarousel() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (hovered || focused || reduceMotion) return;
    const timer = window.setTimeout(() => {
      setActive((current) => (current + 1) % testimonials.length);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [active, focused, hovered, reduceMotion]);

  const { quote, role, initials } = testimonials[active];

  return (
    <section
      aria-label="Sample testimonials"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      className="relative isolate order-last grid min-h-[27rem] place-items-center overflow-hidden rounded-[2rem] bg-[radial-gradient(ellipse_at_18%_15%,#fa7158,transparent_50%),radial-gradient(ellipse_at_75%_78%,#ac3764,transparent_60%),linear-gradient(145deg,#843140,#3a142a)] px-4 py-18 sm:px-8 lg:order-first lg:min-h-[45rem]"
    >
      <AnimatedShader />
      <div className="relative w-full max-w-[27rem] rounded-3xl border border-white/25 bg-black/55 px-6 py-6 text-white backdrop-blur-md sm:px-8">
        <div className="flex items-center justify-between gap-4">
          <span aria-hidden="true" className="font-serif text-5xl leading-9 text-white/85">“</span>
          <span className="text-xs font-medium text-white/85">Sample testimonial</span>
        </div>
        <div aria-live={focused ? "polite" : "off"} className="grid min-h-[11rem] items-center sm:min-h-[10rem]">
          <AnimatePresence initial={false}>
            <motion.figure
              key={active}
              initial={reduceMotion ? false : { opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -5 }}
              transition={{ duration: reduceMotion ? 0 : 0.5, ease: "easeInOut" }}
              className="col-start-1 row-start-1 py-2"
            >
              <blockquote className="text-lg leading-snug font-medium sm:text-xl">{quote}</blockquote>
              <figcaption className="mt-5 flex items-center gap-3 text-sm text-white/90">
                <span aria-hidden="true" className="grid size-10 place-items-center rounded-full border border-white/25 bg-white/10 text-xs font-semibold">
                  {initials}
                </span>
                {role}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-4 flex justify-center" role="group" aria-label="Select a testimonial">
        {testimonials.map(({ role: slideRole }, index) => (
          <button
            key={slideRole}
            type="button"
            aria-label={`Show testimonial ${index + 1}`}
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            className="grid h-10 w-10 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-white"
          >
            <span className={`h-2 rounded-full motion-safe:transition-[width,background-color] ${active === index ? "w-6 bg-white" : "w-2 bg-white/65"}`} />
          </button>
        ))}
      </div>
    </section>
  );
}
