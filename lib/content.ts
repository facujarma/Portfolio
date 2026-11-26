// Contenido del portfolio. Sin medidas ni colores: eso vive en los tokens.

export const nav = [
  { index: "01.", label: "About", href: "#about" },
  { index: "02.", label: "Work", href: "#work" },
  { index: "03.", label: "Contact", href: "#contact" },
];

export const site = {
  status: "available",
  email: "facundo.jarma@gmail.com",
};

export const hero = {
  eyebrow: "Portfolio",
  name: "Facundo Jarma",
  role: "Full stack developer",
  primary: { label: "Projects", href: "#work" },
  secondary: { label: "Contact me", href: "#contact" },
  sticker: { top: "Hand made", bottom: "est. 2020" },
};

export const about = {
  title: "Hey, I'm Facundo",
  body: "I'm an UBA student based in Buenos Aires, raised by YouTube videos and puzzles. I like when things load fast and are understood easily.",
};

export const connect = {
  kicker: "Don't worry, I'll make it real",
  title: "Let's connect!",
  cta: "Send me a message",
  href: "mailto:facundo.jarma@gmail.com",
};

export const monogram = { letters: "FJ" };

export const present = {
  title: "Present",
  body: "Graduating ORT, starting at UBA, and looking for my first full-time job.",
};

export const stats = [
  { value: "+5", label: "Years coding", accent: true },
  { value: "12", label: "Projects", accent: false },
];

export const stack = {
  tag: "</stack>",
  items: [
    { label: "TypeScript", accent: true },
    { label: "Figma" },
    { label: "node" },
    { label: "React" },
    { label: "Next.js" },
    { label: "Postgres" },
    { label: "Tailwind" },
  ],
};

export const awards = {
  tag: "</awards>",
  year: "OIA 2023",
  title: "National gold",
};

export const story = {
  label: "How did we get here?",
  text: "I started programming in 2020, at 11 years old, in the middle of the pandemic. Without anyone to help me, I learned with YouTube videos in my free time. I gained experience, and today I build full products, head to toe.",
  highlight: ["2020", "11", "YouTube"],
};

export const work = {
  title: "Selected work",
  rows: [
    {
      number: "01",
      title: "BuildData",
      category: "SaaS",
      body: "Plataforma de datos para construcción: API en una VM de GCP, frontend en Vercel y un pipeline que convierte planillas en decisiones.",
      href: "#",
    },
    {
      number: "02",
      title: "Shorts Studio",
      category: "Video",
      body: "Pipeline de video vertical: escenas 3D renderizadas por código y encoladas con concurrencia limitada para no fundir la máquina.",
      href: "#",
    },
    {
      number: "03",
      title: "OIA Argentina",
      category: "Algorithms",
      body: "Olimpiadas de informática: algoritmos y estructuras de datos contra reloj. Medalla de oro en la instancia nacional.",
      href: "#",
    },
  ],
};

export const footer = {
  top: "Let's build",
  bottom: "something",
  links: [
    { label: "Email", href: "mailto:facundo.jarma@gmail.com" },
    { label: "Github", href: "https://github.com/facujarma" },
    { label: "Instagram", href: "https://instagram.com/facujarma_" },
    { label: "LinkedIn", href: "#" },
  ],
};
