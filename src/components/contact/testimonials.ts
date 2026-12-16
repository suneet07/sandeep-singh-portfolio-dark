export interface Testimonial {
  quote: string;
  role: string;
  initials: string;
}

// Illustrative placeholders. Replace with approved customer quotes before publishing.
export const testimonials: readonly Testimonial[] = [
  { quote: "Our messaging finally felt consistent across the website, campaigns, and sales materials.", role: "Brand team", initials: "BT" },
  { quote: "The new website made it easier for visitors to find the right services and reach our team.", role: "Website team", initials: "WT" },
  { quote: "We could see which campaigns generated qualified enquiries and put more effort into what worked.", role: "Growth team", initials: "GT" },
  { quote: "Having one production team for the event and its follow-up content made the rollout easier to manage.", role: "Events team", initials: "ET" },
];
