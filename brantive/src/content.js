// ============================================================
//  BRANTIVE — CONTENT CONFIG
//  Edit this file to update any text, numbers, or images
//  on the website without touching component code.
// ============================================================

export const NAV = {
  links: [
    { label: "Home",     href: "#home" },
    { label: "About",    href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Work",     href: "#work" },
    { label: "Contact",  href: "#contact" },
  ],
};

export const HERO = {
  headlineLine1: "WE",
  headlineLine2: "DON'T",
  headlineAccent: "BUILD",   // rendered in crimson
  headlineLine3: "BRANDS",
  tagline: "We architect perception. We forge\nmovements. We create legacies.",
  watermark: "LEGACY",
};

export const ABOUT = {
  label: "Who We Are",
  heading: "A creative solution to all your branding issues.",
  body: "Brantive is where strategy meets craft. We don't just design logos — we build the entire world your brand lives in. From identity systems to brand voice, we shape how the world perceives you.",
  stats: [
    { number: "120+", label: "Brands Transformed" },
    { number: "08",   label: "Years of Craft" },
    { number: "34",   label: "Awards Won" },
    { number: "100%", label: "Client Retention" },
  ],
};

export const SERVICES = {
  label: "What We Do",
  heading: "Our Services",
  items: [
    {
      number: "01",
      title: "Brand Identity",
      description:
        "Logos, color systems, typography, and the visual language that makes you instantly recognizable and unforgettable.",
    },
    {
      number: "02",
      title: "Brand Strategy",
      description:
        "Positioning, messaging, and competitive mapping that gives your brand a clear direction and purpose in the market.",
    },
    {
      number: "03",
      title: "Digital Experience",
      description:
        "Websites, interfaces, and digital touchpoints designed to express your brand while converting and delighting users.",
    },
  ],
};

export const WORK = {
  label: "Portfolio",
  heading: "Selected Work",
  // To add a real image: set image: "/path/to/img.jpg"
  items: [
    {
      tag: "Brand Identity",
      title: "Archetype Studio — Full Brand Overhaul",
      letter: "A",
      image: null,
      tall: true,
    },
    {
      tag: "Strategy",
      title: "Maeva Collective",
      letter: "M",
      image: null,
      tall: false,
    },
    {
      tag: "Digital",
      title: "Velour Digital",
      letter: "V",
      image: null,
      tall: false,
    },
  ],
};

export const CONTACT = {
  label: "Get In Touch",
  heading: "Let's Build Something Real.",
  body: "Ready to stop blending in and start standing out? Let's talk about what Brantive can do for you.",
  buttonLabel: "Start a Project",
  email: "hello@brantive.com",
};

export const FOOTER = {
  copyright: "© 2025 Brantive. All rights reserved.",
  email: "hello@brantive.com",
};
