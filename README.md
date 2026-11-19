# Portfolio — Facundo Jarma

Portfolio personal. El diseño salió del moodboard de FigJam
[`Moodboard Portfolio`](https://www.figma.com/board/sf3Rd35ob9xR64fJ767rO3/Moodboard-Porfolio)
y vive como página **Portfolio v2** en el archivo de Figma
[`Portfolio`](https://www.figma.com/design/cTBbXxakPbWvIlDrTtEnbo/Portfolio).
El mock navegable de referencia es `design-mock.html`.

**Stack:** Next.js 16 (App Router) + TypeScript + Tailwind CSS v4.

## Correr el proyecto

Node ≥ 20 (en esta máquina: `nvm use 22`).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de producción
```

## Dónde tocar el contenido

Todo el texto está en **`lib/content.ts`**: nav, hero, bento (about, terminal,
monograma, stack, nota, stats, contacto, awards), manifesto, proyectos y footer.

## Estructura

```
app/
  layout.tsx        fuentes (Inter + Playfair Display Italic + JetBrains Mono)
  globals.css       tokens, .shell (1440px), escala tipográfica, .card, .tag
  page.tsx          composición: Nav → Hero → Bento → Projects → Manifesto → Footer
components/
  Nav.tsx           sticky con barra de progreso, scrollspy y menú mobile
  Hero.tsx          FULL STACK / developer + badge + barras navy + sticker
  Bento.tsx         8 cajas: about, terminal, monograma, stack, nota, stats, contacto, awards
  Projects.tsx      registros numerados con miniatura inclinada
  Manifesto.tsx     párrafo que se revela palabra por palabra con el scroll
  Footer.tsx        cierre tipográfico + links
  Reveal.tsx        aparición on-scroll (IntersectionObserver)
lib/content.ts      contenido editable
.design/            renders y recortes de referencia (gitignored)
design-mock.html    mock HTML del diseño (sirve para recapturar en Figma)
```

## Decisiones de diseño

- **Paleta:** base `#0B0D12`, paneles `#12151C` / `#171B24`, hairline `#262B36`,
  lima `#D8FF3E` como único acento y papel `#F1ECE1` para el módulo hand-made.
- **Tres voces tipográficas:** Inter (grito, versalita), Playfair Display Italic
  (contrapunto editorial) y JetBrains Mono (labels, números, tags).
- **Secciones diferenciadas por registro**, no por líneas: aire en el hero,
  bento apretado, registros de proyectos, párrafo gigante, cierre tipográfico.
- **Elementos disruptivos:** sticker rotado -7°, nota de papel con cinta, tags
  del stack inclinadas entre -9° y +7°, miniaturas de proyectos a -2.5°.
- **Scroll:** el manifiesto se revela palabra por palabra (de gris a blanco, con
  los años y YouTube en lima) y una barra vertical marca el progreso.

## Tokens

| Token | Valor | Uso |
|---|---|---|
| `--color-base` | `#0B0D12` | fondo |
| `--color-panel` | `#12151C` | tarjetas |
| `--color-panel2` | `#171B24` | tarjetas secundarias, pills |
| `--color-line` | `#262B36` | bordes y hairlines |
| `--color-fg` | `#F3F4F1` | texto principal |
| `--color-muted` | `#8E95A3` | texto secundario |
| `--color-lime` | `#D8FF3E` | acento, CTA, tags activas |
| `--color-blue` | `#2E5BFF` | degradado del hero |
| `--color-paper` | `#F1ECE1` | módulo hand-made |
