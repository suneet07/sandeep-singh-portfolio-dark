"use client";

import { useEffect, useRef } from "react";

export default function ContactLocation() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    function syncPlayback() {
      if (!video) return;
      if (visible && !preference.matches) {
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.15;
      syncPlayback();
    }, { threshold: 0.15 });

    syncPlayback();
    observer.observe(video);
    preference.addEventListener("change", syncPlayback);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", syncPlayback);
    };
  }, []);

  return (
    <section
      className="relative isolate flex overflow-hidden border-y border-[#8bceed]/30 bg-[#142b3d] bg-[radial-gradient(ellipse_at_12%_12%,#4a8198,transparent_58%),radial-gradient(ellipse_at_72%_80%,#284e7d,transparent_68%)] px-6 pt-[clamp(10rem,36vw,15rem)] pb-8 text-white shadow-[inset_0_1px_0_#ffffff45] sm:px-12 lg:min-h-[clamp(29rem,58svh,35rem)] lg:items-center lg:py-10 lg:pl-[6vw]"
      aria-labelledby="contact-location-heading"
    >
      <video
        ref={videoRef}
        src="/contact-location.mp4"
        poster="/contact-location.webp"
        className="pointer-events-none absolute inset-x-0 top-0 -z-20 h-[clamp(13rem,44vw,18rem)] w-full object-cover object-[center_48%] lg:left-auto lg:h-full lg:w-1/2 lg:object-[right_48%]"
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[clamp(13rem,44vw,18rem)] bg-linear-to-t from-[#142b3d] to-transparent lg:left-1/2 lg:h-full lg:bg-linear-to-r lg:from-[#142b3d]/25 lg:to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-0 right-0 -z-10 h-[clamp(13rem,44vw,18rem)] w-[clamp(3rem,10vw,10rem)] mask-[linear-gradient(to_right,transparent,#000_85%)] border-r border-white/30 bg-linear-to-l from-[#a5dfff]/30 to-transparent shadow-[inset_-1px_0_4px_#e2f7ff66] backdrop-blur-lg lg:h-full"
        aria-hidden="true"
      />
      <div className="w-fit max-w-xl rounded-[2rem] border border-white/35 bg-[#142b3d]/75 bg-linear-to-br from-white/25 to-white/5 p-6 shadow-[inset_0_1px_1px_#ffffff66,0_18px_48px_#07121d55] backdrop-blur-2xl sm:p-8 lg:max-w-[41vw]">
        <h2 id="contact-location-heading" className="text-[clamp(2.75rem,6vw,5rem)] leading-none font-semibold tracking-[-0.065em]">
          Find us
        </h2>
        <address className="mt-5 text-base leading-relaxed text-[#edf8ff] not-italic sm:text-xl">
          <strong className="mb-1 block text-xl font-semibold text-white sm:text-2xl">Lets Digital Marketing</strong>
          E-44/A, 2nd Floor, Block E, Jawahar Park<br />
          Laxmi Nagar, New Delhi 110092
        </address>
        <a
          className="mt-7 inline-flex min-h-12 items-center rounded-full border border-white/60 bg-[#b9eaff]/90 px-5 py-1.5 text-sm font-semibold text-[#102a36] shadow-[inset_0_2px_3px_#fffc,0_5px_16px_#08243366] backdrop-blur-xl hover:bg-[#e5faff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          href="https://maps.app.goo.gl/Sj3atHfiztpNwxLu6"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Lets Digital Marketing in Google Maps (opens in a new tab)"
        >
          Open Google Maps
        </a>
      </div>
    </section>
  );
}
