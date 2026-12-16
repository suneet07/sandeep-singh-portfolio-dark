import { Cormorant_Garamond, Instrument_Serif } from "next/font/google";

export const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

// Display serif for the home page: used in italic for accent words
// ("that *grow* online"). Pairs with the site's Geist sans (navbar/body) and
// echoes the italic Cormorant already used in the footer and About page.
export const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});
