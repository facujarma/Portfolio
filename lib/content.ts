// Contenido editable del portfolio. Sin medidas ni colores: eso vive en los tokens.

export const nav = [
  { label: "01 About", href: "#about" },
  { label: "02 Work", href: "#work" },
  { label: "03 Craft", href: "#craft" },
  { label: "04 Contact", href: "#contact" },
];

export const site = {
  brand: "FJ",
  who: "Facundo Jarma — Full Stack",
  ctaLabel: "Let's talk",
  email: "facundo.jarma@gmail.com",
};

export const hero = {
  badge: "Open for work — 2026",
  titleTop: "Full stack",
  titleBottom: "developer",
  sub: "Estudiante de UBA en Buenos Aires. Construyo productos rápidos y cuidados.",
  primary: { label: "Ver proyectos", href: "#work" },
  secondary: { label: "Hablemos", href: "#contact" },
  sticker: { top: "Hand-made", bottom: "since 2020" },
};

export const about = {
  tag: "<about/>",
  title: "Hey, I'm Facundo",
  body: "Full stack developer. Estudiante de UBA, criado a base de YouTube y puzzles. Me gusta que las cosas carguen rápido y se entiendan sin manual.",
  pill: "CV mode",
};

export const terminal = [
  { cmd: "$ whoami", out: "facundo.jarma" },
  { cmd: "$ uptime", out: "since 2020 · buenos aires" },
  { cmd: "$ stack --current", out: "ts, react, next, node" },
  { cmd: "$ node", out: "postgres, tailwind" },
];

export const monogram = {
  letters: "FJ",
  role: "full stack dev",
  status: "● disponible",
};

export const stack = {
  tag: "<stack/>",
  title: "Herramientas",
  // el componente alterna la inclinación; acá sólo se marca la principal
  items: [
    { label: "TypeScript", accent: true },
    { label: "React" },
    { label: "Next.js" },
    { label: "Tailwind" },
    { label: "Node" },
    { label: "Postgres" },
    { label: "Figma" },
  ],
};

export const note = {
  label: "// now",
  title: "Ahora",
  body: "Terminando ORT, arrancando UBA y buscando el primer trabajo full time.",
};

export const stats = [
  { value: "5+", label: "años codeando", accent: true },
  { value: "12", label: "proyectos", accent: false },
];

export const contact = {
  tag: "<contact/>",
  title: "Let's connect",
  body: "Don't worry, i'll make it real.",
  email: "facundo.jarma@gmail.com",
};

export const awards = {
  tag: "<awards/>",
  title: "Reconocimiento",
  year: "OIA 2023",
  badge: "Oro nacional",
  note: "Olimpiada de Informática Argentina.",
};

export const manifesto = {
  index: "03 — Craft",
  text: "Empecé a programar en 2020, a los 11, en el medio de la pandemia. Sin nadie en casa que me enseñe, aprendí con videos de YouTube en mi tiempo libre. Con los años gané experiencia y hoy construyo productos completos, de punta a punta.",
  highlight: ["2020", "11", "YouTube"],
};

export const projects = [
  {
    number: "01",
    title: "BuildData",
    tags: ["Next.js", "Postgres", "GCP", "B2B SaaS"],
    body: "Plataforma de datos para construcción. API en una VM de GCP, frontend en Vercel y un pipeline que convierte planillas en decisiones.",
    href: "#",
    tone: "blue",
  },
  {
    number: "02",
    title: "Shorts Studio",
    tags: ["Remotion", "three.js", "Node"],
    body: "Pipeline de video vertical: escenas 3D renderizadas por código y encoladas con concurrencia limitada para no fundir la máquina.",
    href: "#",
    tone: "violet",
  },
  {
    number: "03",
    title: "OIA Argentina",
    tags: ["Algorithms", "C++", "Team"],
    body: "Olimpiadas de informática argentinas: algoritmos y estructuras de datos contra reloj, resolviendo problemas que no se parecen a nada de la facultad.",
    href: "#",
    tone: "mint",
  },
] as const;

export const footer = {
  titleTop: "Let's build",
  titleBottom: "something",
  links: [
    { label: "Email", href: "mailto:facundo.jarma@gmail.com" },
    { label: "GitHub", href: "https://github.com/facujarma" },
    { label: "Instagram", href: "https://instagram.com/facujarma_" },
    { label: "LinkedIn", href: "#" },
  ],
  fine: "Buenos Aires, AR — 2026",
};
