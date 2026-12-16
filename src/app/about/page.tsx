// -----------------------------------------------------------------------------
// ABOUT — dark design. Three one-screen sections, each with its own idea:
//   1. AboutHero      "profile file": giant stacked name, cut-out portrait
//                     breaking through it, a fact sheet down the side
//   2. AboutStory     his story as a big paragraph that lights up word by word,
//                     next to a photo stack; two company chips
//   3. AboutRecord    "on the record": a horizontal film strip of real photos
//                     (awards, summits, memberships) that drifts with the scroll
//   + AboutCta        one closing line + buttons
// All facts come from data/about.ts (taken from his companies' websites and
// his Instagram). No invented numbers. Uses home.css helpers (.accent-mark).
// -----------------------------------------------------------------------------

import type { Metadata } from "next";
import HomeReveals from "@/components/home/HomeReveals";
import AboutHero from "@/components/about/AboutHero";
import AboutStory from "@/components/about/AboutStory";
import AboutRecord from "@/components/about/AboutRecord";
import AboutCta from "@/components/about/AboutCta";
import "@/components/home/home.css";

export const metadata: Metadata = {
  title: "About | Sandeep Singh",
  description:
    "Sandeep Singh, Founder & CEO of Lets Digital Marketing and Fusion Viral, New Delhi. His story, his companies and the rooms he has been in.",
};

export default function AboutPage() {
  return (
    <HomeReveals className="bg-[#0b0a08] text-[#f4f1ea]">
      <AboutHero />
      <AboutStory />
      <AboutRecord />
      <AboutCta />
    </HomeReveals>
  );
}
