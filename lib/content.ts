// Todo el contenido editable del portfolio vive acá.
// Los textos marcados con TODO son placeholders del diseño de Figma.

export type EducationItem = {
  period: string;
  place: string;
};

export type ContactItem = {
  label: string;
  href: string;
  underline?: boolean;
};

export type AwardItem = {
  title: string;
  detail?: string;
  year: string;
};

export const nav = [
  { label: "about", href: "#about" },
  { label: "story", href: "#story" },
  { label: "awards", href: "#awards" },
  { label: "contact", href: "#contact" },
];

export const site = {
  eyebrow: "Portfolio",
  navLabel: "Welcome",
  name: "Facundo Jarma",
  role: "Full stack developer",
  intro: {
    title: "Hi, I'm Facundo-",
    body: "I'm an UBA student based in Buenos Aires, I like programming, reading & puzzle-solving",
  },
  connect: {
    kicker: "Don't worry, i'll make it real",
    title: "Let's connect!",
    ctaLabel: "Send me a message",
    ctaHref: "mailto:facundo.jarma@gmail.com",
  },
  education: [
    { period: "2021 - 2026", place: "ORT Argentina" },
    { period: "2026 - today", place: "UBA - (carrera)" }, // TODO: nombre de la carrera
  ] satisfies EducationItem[],
  extracurricular: [] as string[], // TODO: el diseño deja esta columna vacía
  emptyLabel: "coming soon",
  contact: [
    {
      label: "facundo.jarma@gmail.com",
      href: "mailto:facundo.jarma@gmail.com",
      underline: true,
    },
    { label: "+54 911 6767 6767", href: "tel:+5491167676767" }, // TODO: número real
    { label: "@facujarma_", href: "https://instagram.com/facujarma_" },
  ] satisfies ContactItem[],
  story: {
    title: "How did we get here?",
    // TODO: "(lenguaje)" quedó pendiente en Figma
    body: "I started programming in 2020, at the age of 11, in the middle of the pandemic. Without someone in my family to teach me, I resorted to watching youtube videos in my free time to learn (lenguaje) myself. Over the course of the years, I gained experience programming, and joined OIA in 2023 while being the youngest",
  },
  awards: [] as AwardItem[], // TODO: la tarjeta de Awards está vacía en Figma
};
