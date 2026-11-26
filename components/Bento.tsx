import {
  about,
  awards,
  contact,
  monogram,
  note,
  stack,
  stats,
  terminal,
} from "@/lib/content";
import { Reveal } from "./Reveal";

/** Inclinaciones rotativas: el desorden es del sistema, no de cada tag. */
const TILTS = ["-rotate-6", "rotate-3", "-rotate-2", "rotate-6", "-rotate-3", "rotate-2"];

function Tag({ children }: { children: string }) {
  return <div className="tag">{children}</div>;
}

export function Bento() {
  return (
    <section id="about" className="pb-24">
      <div className="shell">
        <div className="mb-8 flex items-center gap-4">
          <span className="mono text-lime">01</span>
          <span className="h-px w-16 bg-line" />
          <span className="mono">about</span>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* about */}
          <Reveal as="article" className="card p-6 md:p-8 lg:col-span-6">
            <div className="flex items-start justify-between gap-4">
              <Tag>{about.tag}</Tag>
              <span className="chip rotate-3">{about.pill}</span>
            </div>
            <h3 className="text-card mt-6 font-extrabold">{about.title}</h3>
            <p className="mt-4 max-w-md leading-relaxed text-muted">
              {about.body}
            </p>
          </Reveal>

          {/* terminal */}
          <Reveal
            as="article"
            delay={60}
            className="card bg-base p-6 font-mono text-xs leading-loose text-fg/80 lg:col-span-3"
          >
            <div className="mb-4 flex gap-1.5">
              <i className="size-2 rounded-full bg-[#ff5f57]" />
              <i className="size-2 rounded-full bg-[#febc2e]" />
              <i className="size-2 rounded-full bg-[#28c840]" />
            </div>
            {terminal.map((line) => (
              <div key={line.cmd} className="mb-2">
                <span className="block text-lime">{line.cmd}</span>
                <span className="block">{line.out}</span>
              </div>
            ))}
            <span className="text-lime motion-safe:animate-pulse">▌</span>
          </Reveal>

          {/* monograma */}
          <Reveal
            as="article"
            delay={120}
            className="card flex flex-col items-center justify-center gap-2 bg-panel2 p-6 text-center lg:col-span-3"
          >
            <span className="font-serif text-7xl italic leading-none">
              {monogram.letters}
            </span>
            <span className="font-mono text-xs uppercase tracking-widest text-lime">
              {monogram.role}
            </span>
            <span className="mono mt-4">{monogram.status}</span>
          </Reveal>

          {/* stack con chips inclinados */}
          <Reveal as="article" className="card p-6 md:p-8 lg:col-span-4">
            <Tag>{stack.tag}</Tag>
            <h3 className="text-title mt-3 font-semibold">{stack.title}</h3>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {stack.items.map((item, i) => (
                <span
                  key={item.label}
                  className={`chip hover:rotate-0 ${TILTS[i % TILTS.length]} ${
                    item.accent ? "chip-accent" : ""
                  }`}
                >
                  {item.label}
                </span>
              ))}
            </div>
          </Reveal>

          {/* nota de papel */}
          <Reveal
            as="article"
            delay={60}
            className="card bg-paper p-6 text-ink md:p-8 lg:col-span-4"
          >
            <span className="absolute -top-3 left-1/2 h-6 w-28 -translate-x-1/2 -rotate-3 bg-white/40" />
            <div className="font-mono text-xs uppercase tracking-widest text-ink/50">
              {note.label}
            </div>
            <h3 className="mt-2 font-serif text-3xl italic">{note.title}</h3>
            <p className="mt-3 leading-relaxed text-ink/80">{note.body}</p>
          </Reveal>

          {/* stats */}
          <div className="grid gap-4 lg:col-span-4">
            {stats.map((stat, i) => (
              <Reveal
                as="article"
                key={stat.label}
                delay={i * 60}
                className="card flex flex-col items-center justify-center gap-2 py-8"
              >
                <b
                  className={`font-mono text-5xl leading-none ${
                    stat.accent ? "text-lime" : "text-fg"
                  }`}
                >
                  {stat.value}
                </b>
                <span className="mono">{stat.label}</span>
              </Reveal>
            ))}
          </div>

          {/* contacto */}
          <Reveal
            as="article"
            className="card flex flex-col p-6 md:p-8 lg:col-span-8"
          >
            <Tag>{contact.tag}</Tag>
            <h3 className="text-card mt-5 font-extrabold">{contact.title}</h3>
            <p className="mt-2 text-muted">{contact.body}</p>
            <div className="mt-auto flex items-center gap-6 pt-10">
              <a
                href={`mailto:${contact.email}`}
                className="border-b border-line pb-1 font-mono text-sm transition-colors hover:border-lime hover:text-lime"
              >
                {contact.email}
              </a>
              <a
                href={`mailto:${contact.email}`}
                aria-label="Escribime"
                className="ml-auto grid size-14 place-items-center rounded-full bg-lime text-2xl text-ink transition-transform hover:rotate-45"
              >
                ↗
              </a>
            </div>
          </Reveal>

          {/* awards */}
          <Reveal
            as="article"
            id="awards"
            delay={60}
            className="card flex flex-col p-6 md:p-8 lg:col-span-4"
          >
            <Tag>{awards.tag}</Tag>
            <h3 className="text-title mt-3 font-semibold">{awards.title}</h3>
            <div className="mt-auto flex flex-col items-start gap-3 pt-8">
              <span className="font-serif text-4xl">{awards.year}</span>
              <span className="chip chip-accent">{awards.badge}</span>
              <span className="text-sm text-muted">{awards.note}</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
