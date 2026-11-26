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
      period: "2026 — actualidad",
      role: "Desarrollador principal",
      summary:
        "Plataforma de gestión de obras para constructoras argentinas, en validación con primeros clientes y usuarios de prueba.",
      bullets: [
        "Desarrollé un bot de WhatsApp para registrar datos de obra y solicitar aclaraciones ante información incompleta.",
        "Construí el frontend con Next.js y Supabase y colaboré en el backend con Node.js y Express.",
        "Configuré el dominio y el despliegue en Cloudflare y Vercel; colaboré en el material comercial y el contacto con potenciales clientes.",
      ],
      tech: ["Next.js", "Supabase", "Node.js", "Express", "WhatsApp Business API", "Cloudflare", "Vercel"],
      href: "#",
    },
    {
      number: "02",
      title: "Habits",
      period: "2025",
      bullets: [
        "Desarrollé una aplicación web para gestionar hábitos, lecturas y rutinas de gimnasio, y compartirlos con amigos y comunidades.",
        "Completé el proyecto con 100 horas de trabajo en Neighborhood, un desafío de Hack Club.",
      ],
      tech: ["Next.js", "Supabase", "Tailwind CSS"],
      href: "#",
    },
    {
      number: "03",
      title: "Examly AI",
      period: "2023",
      bullets: [
        "Desarrollé una aplicación web que genera preguntas de estudio con la API de ChatGPT para practicar y repasar contenidos.",
        "Diseñé la interfaz en Figma e implementé la aplicación con React y Firebase.",
      ],
      tech: ["React", "Firebase", "ChatGPT API", "Figma"],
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
