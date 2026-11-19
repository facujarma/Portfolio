# Portfolio — Facundo Jarma

Portfolio personal construido a partir del diseño de Figma
[`Portfolio` (node `51:7`, "MacBook Air - 1")](https://www.figma.com/design/cTBbXxakPbWvIlDrTtEnbo/Portfolio?node-id=51-7).

**Stack:** Next.js 16 (App Router) + TypeScript + Tailwind CSS v4.

## Correr el proyecto

Node ≥ 20 (en esta máquina: `nvm use 22`).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de producción
```

## Dónde tocar el contenido

Todo el texto está centralizado en **`lib/content.ts`**. Los `TODO` marcan los
placeholders que quedaron abiertos en el diseño de Figma:

- `education` → nombre de la carrera de UBA.
- `extracurricular` → el diseño deja la columna vacía (si sigue vacía se oculta
  en mobile).
- `contact` → teléfono real.
- `story.body` → el paréntesis `(lenguaje)` y el final del texto están inconclusos.
- `awards` → la tarjeta está vacía en Figma.

## Estructura

```
app/
  layout.tsx        fuentes (Inter + Playfair Display), metadata
  globals.css       tokens, contenedor (.shell, máx 1368px) y escala tipográfica
  page.tsx          composición de la página
components/
  Nav.tsx           navbar sticky con anclas, scrollspy y menú mobile
  Hero.tsx          nombre + rol + indicador de scroll
  BlueBars.tsx      franjas con degradado azul de la derecha
  BentoGrid.tsx     <education/>, <extracurricular/>, <contact/>
  ConnectRow.tsx    "Hi, I'm Facundo-" + "Let's connect!"
  StoryCard.tsx     "How did we get here?"
  AwardsCard.tsx    Awards
  Reveal.tsx        aparición on-scroll (IntersectionObserver)
lib/content.ts      contenido editable + links del navbar
.design/            renders de Figma usados como referencia
```

## Layout

- Contenedor: `.shell` = **máximo 1368px**, centrado; en pantallas más anchas
  aparecen márgenes laterales.
- Anclas del navbar: `#about`, `#story`, `#awards`, `#contact` (con
  `scroll-padding-top` para que el header sticky no tape el título).
- Pendiente: sección de **proyectos** al final (sin diseñar en Figma todavía).

## Fidelidad con el diseño

La implementación se midió contra el render de Figma a 1280px: posiciones de
tarjetas, alturas (955/278/714/449), colores y tipografías coinciden. Los
degradados azules usan stops muestreados del render de Figma porque su
interpolación no es lineal en sRGB.

## Tokens (de Figma)

| Token | Valor | Uso |
|---|---|---|
| `--color-ink` | `#101318` | fondo y tarjetas |
| `--color-nav` | `#20242c` | barra superior |
| `--color-line` | `#30343b` | bordes de tarjeta |
| `--color-fg` | `#f5f5f5` | texto principal |
| `--color-muted` | `#d2d2d2` | texto secundario |
| `--color-accent` | `#5180f2` | tags `<education/>` |
| `--color-blue` | `#0b38a5` | base del degradado |
