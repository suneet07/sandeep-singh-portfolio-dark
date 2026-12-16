"use client";

import { motion } from "framer-motion";

const VIEW = { w: 1280, h: 676 };

const PEOPLE = [
  { src: "/avatars/1.jpg", x: 198, y: 244, label: "North America" },
  { src: "/avatars/2.jpg", x: 628, y: 174, label: "Europe" },
  { src: "/avatars/3.jpg", x: 1050, y: 244, label: "East Asia" },
  { src: "/avatars/4.jpg", x: 448, y: 476, label: "South America" },
  { src: "/avatars/5.jpg", x: 688, y: 488, label: "Africa", hub: true },
  { src: "/avatars/6.jpg", x: 1000, y: 406, label: "Southeast Asia" },
];

const ROUTES: { from: number; to: number; lift: number; sway: number; duration: number }[] = [
  { from: 0, to: 1, lift: 110, sway: -30, duration: 7.2 },
  { from: 1, to: 2, lift: 78, sway: 0, duration: 9.4 },
  { from: 0, to: 3, lift: 55, sway: -70, duration: 6.4 },
  { from: 1, to: 4, lift: 20, sway: 70, duration: 8.2 },
  { from: 2, to: 4, lift: 150, sway: 40, duration: 10.5 },
  { from: 3, to: 4, lift: 86, sway: -10, duration: 6.8 },
  { from: 4, to: 5, lift: 64, sway: 16, duration: 7.6 },
  { from: 2, to: 5, lift: 42, sway: 24, duration: 5.8 },
];

function arc(from: number, to: number, lift: number, sway: number) {
  const a = PEOPLE[from];
  const b = PEOPLE[to];
  const mx = (a.x + b.x) / 2 + sway;
  const my = (a.y + b.y) / 2 - lift;
  return `M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`;
}

export default function AvailabilityMap() {
  return (
    <section id="availability" aria-labelledby="availability-heading" className="scroll-mt-[var(--navbar-offset)] bg-[#f6f7f8] font-sans text-neutral-950">
      <div className="mx-auto flex min-h-[calc(100vh-88px)] max-w-[1120px] flex-col px-5 pt-16 pb-8 sm:px-8">
        <div className="text-center">
          <p className="inline-flex items-center rounded-full border border-black/[0.05] bg-white px-3.5 py-1 text-[13px] font-medium tracking-[-0.01em] text-neutral-800 shadow-[0_1px_1px_rgba(16,24,40,0.04),0_8px_18px_rgba(16,24,40,0.06)]">
            Availability
          </p>
          <h2 id="availability-heading" className="mx-auto mt-6 text-[2.15rem] font-bold leading-[1.1] tracking-[-0.04em] text-neutral-950 sm:text-[2.75rem]">
            We are available everywhere
          </h2>
          <p className="mx-auto mt-4 max-w-[430px] text-[15px] font-medium leading-6 tracking-[-0.015em] text-neutral-900">
            Our platform is available in all countries, will support from over 20,000+
            representatives
          </p>
        </div>

        <div className="relative mt-2 w-full sm:mt-4">
          <img
            src="/world-dots.webp?v=2"
            alt=""
            className="pointer-events-none w-full select-none"
            style={{
              maskImage:
                "radial-gradient(ellipse 84% 78% at 50% 50%, #000 60%, transparent 94%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 84% 78% at 50% 50%, #000 60%, transparent 94%)",
            }}
          />

          <svg
            viewBox={`0 0 ${VIEW.w} ${VIEW.h}`}
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {ROUTES.map((route) => {
              const d = arc(route.from, route.to, route.lift, route.sway);
              return (
                <g key={`${route.from}-${route.to}`}>
                  <path
                    d={d}
                    fill="none"
                    stroke="#8ebfed"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    opacity="0.95"
                  />
                  <motion.path
                    d={d}
                    fill="none"
                    stroke="#1d7ed4"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    pathLength={1000}
                    strokeDasharray="16 1000"
                    initial={{ strokeDashoffset: route.from * -120 }}
                    animate={{ strokeDashoffset: [route.from * -120, route.from * -120 - 1000] }}
                    transition={{
                      duration: route.duration,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                </g>
              );
            })}
          </svg>

          {PEOPLE.map((person, index) => (
            <div
              key={person.label}
              className="absolute"
              style={{
                left: `${(person.x / VIEW.w) * 100}%`,
                top: `${(person.y / VIEW.h) * 100}%`,
                transform: "translate(-50%, -50%)",
              }}
            >
              <motion.div
                className="relative"
                animate={{ y: [0, person.hub ? -7 : -5, 0] }}
                transition={{
                  duration: 3.4 + index * 0.35,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {person.hub && (
                  <motion.span
                    className="absolute inset-0 rounded-full border border-sky-500/50"
                    animate={{ scale: [1, 1.55], opacity: [0.55, 0] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
                  />
                )}
                <img
                  src={person.src}
                  alt=""
                  className={`relative rounded-full object-cover ring-2 ring-white shadow-[0_6px_16px_rgba(15,23,42,0.18)] ${
                    person.hub
                      ? "h-12 w-12 sm:h-14 sm:w-14"
                      : index === 5
                        ? "h-8 w-8 sm:h-10 sm:w-10"
                        : "h-10 w-10 sm:h-12 sm:w-12"
                  }`}
                />
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
