// -----------------------------------------------------------------------------
// HOME PAGE CONTENT
// All text on the home page lives in this one file so it can be reviewed and
// changed without touching layout or animation code.
//
// Writing convention: wrap a word in *asterisks* to set it in the italic
// display serif (Instrument Serif), e.g. "that *grow* online".
//
// ⚠ Items marked PLACEHOLDER are draft copy / sample numbers written for the
//   design. Confirm them with Sandeep sir before the site goes live.
// Facts that are NOT placeholders (roles, companies, services, address, links)
// come from the existing About, Contact and Footer code.
// -----------------------------------------------------------------------------

// ---- Hero -------------------------------------------------------------------
export const hero = {
  lineOne: "Building brands",
  lineTwo: "that *grow* online.",
  role: "Founder & CEO",
  companies: "Lets Digital Marketing — Fusion Viral",
  location: "New Delhi, India",
};

// ---- Services index ------------------------------------------------------------
// Descriptions are PLACEHOLDER draft copy. `tags` are the small chips shown on hover.
// `image` = free stock photo from Unsplash (Unsplash License: free for commercial use,
// no permission needed). Loaded straight from images.unsplash.com (allowed in next.config.ts).
// `credit` = photographer, shown small on the open panel.
export const services = [
  {
    title: "Strategy",
    image: "https://images.unsplash.com/photo-1532622785990-d2c36a76f5a6",
    alt: "Two people sketching a plan on a whiteboard",
    credit: "Kaleidico",
    text: "Clear plans built on research: who to reach, where to show up and what to say.",
    tags: ["Research", "Positioning", "Planning"],
  },
  {
    title: "Branding",
    image: "https://images.unsplash.com/photo-1614036634955-ae5e90f9b9eb",
    alt: "Yellow branded product packaging",
    credit: "Brands&People",
    text: "Names, logos and a voice that stay the same from the website to the last ad.",
    tags: ["Identity", "Voice", "Guidelines"],
  },
  {
    title: "Digital Growth",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    alt: "Performance analytics graphs on a laptop screen",
    credit: "Luke Chesser",
    text: "SEO, paid ads and social campaigns judged by real enquiries, not vanity numbers.",
    tags: ["SEO", "Paid ads", "Social"],
  },
  {
    title: "Websites",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    alt: "A laptop showing website code on a desk",
    credit: "Christopher Gower",
    text: "Fast, clear websites designed to turn visitors into conversations.",
    tags: ["Design", "Development", "CMS"],
  },
  {
    title: "Events",
    image: "https://images.unsplash.com/photo-1773828755374-0ee802d9f44b",
    alt: "A speaker presenting to a large audience in an auditorium",
    credit: "Marwen Larafa",
    text: "Launches and on-ground events planned so the buzz carries over online.",
    tags: ["Launches", "On-ground", "Coverage"],
  },
  {
    title: "Production",
    image: "https://images.unsplash.com/photo-1632187981988-40f3cbaeef5e",
    alt: "A film crew around a camera set-up",
    credit: "Jakob Owens",
    text: "Photo, video and content shot in-house and cut for every platform.",
    tags: ["Photo", "Video", "Reels"],
  },
] as const;

// ---- Ventures bento ----------------------------------------------------------------
export const ventures = {
  agency: {
    tag: "The agency",
    name: "Lets Digital Marketing",
    text: "A full-service digital agency for SEO, web development, online advertising and brand building.",
    href: "https://www.letsdigitalmarketing.com/",
    cta: "Visit letsdigitalmarketing.com",
  },
  viral: {
    tag: "The venture",
    name: "Fusion Viral",
    text: "Content and campaigns made to travel on social media.", // PLACEHOLDER
  },
  ground: {
    tag: "On ground",
    name: "Events & *Production*",
    text: "From the stage to the screen, handled by one team.", // PLACEHOLDER
  },
};

// ---- Who I am --------------------------------------------------------------------
// Fills from grey to ink as you scroll. *Starred* words switch to the serif.
export const whoIAm =
  "I'm Sandeep Singh. I build *brands* for a living. My work sits where strategy, creativity and technology meet, and whether it is a first website or a full campaign, the goal stays the same: help businesses get *found*, get *trusted* and *grow*.";

// ---- Numbers ----------------------------------------------------------------------
// PLACEHOLDER numbers: replace with real figures from Sandeep sir.
export const stats = [
  { value: 10, suffix: "+", label: "Years in digital" },
  { value: 500, suffix: "+", label: "Projects delivered" },
  { value: 2, suffix: "", label: "Companies founded" },
];

// ---- FAQ ----------------------------------------------------------------------------
export const faqs = [
  {
    q: "What does Lets Digital Marketing do?",
    a: "It is a full-service digital agency: strategy, branding, websites, SEO, online advertising, events and production under one roof.",
  },
  {
    q: "How do I start a project with Sandeep's team?",
    a: "Send a message through the Contact page or WhatsApp. Share what you are building and the team will get back to you.",
  },
  {
    q: "Do you handle events and video production too?",
    a: "Yes. Events and production are part of the same team, so the on-ground work and the online campaign are planned together.",
  },
  {
    q: "Where is the office?",
    a: "E-44/A, 2nd Floor, Block E, Jawahar Park, Laxmi Nagar, New Delhi 110092.",
  },
];

// ---- Final call to action ----------------------------------------------------------
export const finalCta = {
  lineOne: "Let's build",
  lineTwo: "something *worth*",
  lineThree: "talking about.",
};

// Same numbers / links already used in the Footer "Let's connect" menu.
export const contactLinks = {
  whatsapp: "https://wa.me/918510004776",
  email: "info@letsdigitalmarketing.com",
  linkedin: "https://in.linkedin.com/in/ldmsandeep",
};
