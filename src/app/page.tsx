// -----------------------------------------------------------------------------
// HOME PAGE
// Sections, top to bottom (each one is its own file in components/home/):
//   1. HomeHero        Three.js stage: portrait materialises, type in front/behind
//   3. ServicesIndex   big editorial list; yellow wipe on hover
//   4. VenturesBento   LDM / Fusion Viral / Events cards with 3D tilt
//   5. WhoIAm          pinned portrait + paragraph that fills in on scroll
//   5b. MomentsGrid    real photos (awards, summits) from Instagram
//   6. NumbersBand     counters (placeholder numbers)
//   7. HomeFaq         dark FAQ accordion
//   8. FinalCta        giant closing line + contact buttons
// All text lives in data/home.ts. Navbar + Footer come from app/layout.tsx.
// Senior's earlier draft components (HomeBanner, AvailabilityMap,
// TestimonialSection) are left in components/ untouched, just not used here.
// -----------------------------------------------------------------------------

import type { Metadata } from "next";
import FinalCta from "@/components/home/FinalCta";
import HomeFaq from "@/components/home/HomeFaq";
import HomeHero from "@/components/home/HomeHero";
import HomeReveals from "@/components/home/HomeReveals";
import MomentsGrid from "@/components/home/MomentsGrid";
import NumbersBand from "@/components/home/NumbersBand";
import ServicesIndex from "@/components/home/ServicesIndex";
import VenturesBento from "@/components/home/VenturesBento";
import WhoIAm from "@/components/home/WhoIAm";
import "@/components/home/home.css";

export const metadata: Metadata = {
  title: "Sandeep Singh | Founder & CEO, Lets Digital Marketing",
  description:
    "Sandeep Singh, Founder & CEO of Lets Digital Marketing and Fusion Viral: strategy, branding, websites, digital growth, events and production.",
};

export default function Home() {
  return (
    <HomeReveals>
      <HomeHero />
      <ServicesIndex />
      <VenturesBento />
      <WhoIAm />
      <MomentsGrid />
      <NumbersBand />
      <HomeFaq />
      <FinalCta />
    </HomeReveals>
  );
}
