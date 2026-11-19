// Todo el contenido editable del portfolio vive acá.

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
  { cmd: "$ stack --current", out: "ts, react, next, node\npostgres, tailwind" },
];

export const monogram = {
  letters: "FJ",
  role: "full stack dev",
  status: "● disponible",
};

export const stack = {
  tag: "<stack/>",
  title: "Herramientas",
  items: [
    { label: "TypeScript", top: 14, left: 6, rot: -9, accent: true },
    { label: "React", top: 2, left: 150, rot: 6 },
    { label: "Next.js", top: 16, left: 262, rot: -4 },
    { label: "Tailwind", top: 52, left: 196, rot: 2 },
    { label: "Node", top: 96, left: 22, rot: 7 },
    { label: "Postgres", top: 88, left: 126, rot: -7 },
    { label: "Figma", top: 98, left: 286, rot: 4 },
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
  // palabras que se resaltan en lima cuando el scroll las revela
  highlight: ["2020", "11", "YouTube"],
};

export const projects = [
  {
    number: "01",
    title: "BuildData",
    tags: ["Next.js", "Postgres", "GCP", "B2B SaaS"],
    body: "Plataforma de datos para construcción. API en una VM de GCP, frontend en Vercel y un pipeline que convierte planillas en decisiones.",
    href: "#",
    gradient: "linear-gradient(135deg,#1B2E6E,#2E5BFF 55%,#8FB0FF)",
  },
  {
    number: "02",
    title: "Shorts Studio",
    tags: ["Remotion", "three.js", "Node"],
    body: "Pipeline de video vertical: escenas 3D renderizadas por código y encoladas con concurrencia limitada para no fundir la máquina.",
    href: "#",
    gradient: "linear-gradient(135deg,#3A2A6E,#7C4DFF 55%,#C6B4FF)",
  },
  {
    number: "03",
    title: "OIA Argentina",
    tags: ["Algorithms", "C++", "Team"],
    body: "Olimpiadas de informática argentinas: algoritmos y estructuras de datos contra reloj, resolviendo problemas que no se parecen a nada de la facultad.",
    href: "#",
    gradient: "linear-gradient(135deg,#0F3D2E,#2FA37A 55%,#9FF0C9)",
  },
];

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
