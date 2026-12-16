// -----------------------------------------------------------------------------
// GALLERY DATA
// Real photos of Sandeep, taken from his Instagram (@ldmsandeep), saved in
// public/gallery/. Har photo ka caption + size yahin hai, taaki Gallery page,
// home ka "Moments" section aur navbar ka photo-fan sab ek hi list use karein.
// Nayi photo add karni ho: file public/gallery/ mein daalo, yahan ek line add karo.
// -----------------------------------------------------------------------------

export type GalleryPhoto = {
  src: string;
  alt: string; // screen readers ke liye
  caption: string; // photo ke neeche dikhne wala chhota text
  tag: "Award" | "Event" | "LDM"; // gallery filter / label
  w: number; // asli width (next/image ko chahiye)
  h: number; // asli height
};

export const gallery: GalleryPhoto[] = [
  { src: "/gallery/acfe-award.webp", alt: "Sandeep Singh receiving an award on stage at an ACFE India chapter event", caption: "Honoured at the ACFE India chapter event", tag: "Award", w: 1345, h: 896 },
  { src: "/gallery/bni-award.webp", alt: "BNI New Delhi Game Changers certificate awarded to Sandeep Singh", caption: "BNI Delhi Game Changers: Best Key Coordinator Member, 2026", tag: "Award", w: 1456, h: 819 },
  { src: "/gallery/rotary-membership.webp", alt: "Sandeep Singh receiving a Rotary Club membership certificate on stage", caption: "Welcomed into the Rotary Club of Delhi Vivek", tag: "Event", w: 1347, h: 896 },
  { src: "/gallery/iia-conference-award.webp", alt: "Sandeep Singh receiving a memento at an internal auditors conference", caption: "Memento at the internal auditors' conference", tag: "Award", w: 1092, h: 1092 },
  { src: "/gallery/wofa-2026.webp", alt: "Sandeep Singh at the World Forum of Accountants 2026 sign in Greater Noida", caption: "World Forum of Accountants 2026, Greater Noida", tag: "Event", w: 1456, h: 819 },
  { src: "/gallery/ldm-campus.webp", alt: "Sandeep Singh standing beside a Lets Digital Marketing standee", caption: "Lets Digital Marketing on campus", tag: "LDM", w: 647, h: 1152 },
  { src: "/gallery/webfair-award.webp", alt: "Sandeep Singh receiving an award at Web Fair 25th edition", caption: "Recognised at Web Fair, 25th edition", tag: "Award", w: 1345, h: 896 },
  { src: "/gallery/aciia-summit.webp", alt: "Sandeep Singh at the ACIIA and IIA India international summit", caption: "ACIIA / IIA India International Summit", tag: "Event", w: 921, h: 1152 },
  { src: "/gallery/aciia-summit-stage.webp", alt: "Group photo on stage at the ACIIA summit with Sandeep Singh", caption: "On stage with the summit speakers", tag: "Event", w: 1269, h: 952 },
  { src: "/gallery/iia-delhi.webp", alt: "Sandeep Singh with two guests at an Institute of Internal Auditors Delhi event", caption: "IIA Delhi: AI in forensics and governance", tag: "Event", w: 647, h: 1152 },
  { src: "/gallery/publisher-letter.webp", alt: "Sandeep Singh holding a letter with a publisher", caption: "Book project letter with the publisher", tag: "Event", w: 865, h: 1152 },
  { src: "/gallery/ldm-campus-team.webp", alt: "Sandeep Singh and a colleague beside a Lets Digital Marketing standee", caption: "The LDM team at a campus drive", tag: "LDM", w: 921, h: 1152 },
];

// Purana code (navbar photo-fan) sirf src ki list maangta hai
export const galleryPhotos = gallery.map((photo) => photo.src);
