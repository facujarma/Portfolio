import {
  about,
  awards,
  connect,
  monogram,
  present,
  stack,
  stats,
} from "@/lib/content";
import { Reveal } from "./Reveal";

/** Inclinaciones rotativas: el desorden es del sistema, no de cada tag. */
const TILTS = ["-rotate-6", "rotate-3", "-rotate-2", "rotate-6", "-rotate-3", "rotate-2"];

export function Bento() {
  return (
    <section id="about" className="pb-20 md:pb-24">
      <div className="shell">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-[1.1fr_0.95fr_1.2fr]">
          {/* about */}
          <Reveal
            as="article"
            className="card p-7 md:col-span-2 md:p-10 lg:col-start-1 lg:row-start-1 lg:col-span-2"
          >
            <h2 className="text-card font-extrabold">{about.title}</h2>
            <p className="mt-4 max-w-lg leading-relaxed text-muted">
              {about.body}
            </p>
          </Reveal>

          {/* let's connect */}
          <Reveal
            as="article"
            id="contact"
            delay={60}
            className="card flex scroll-mt-24 flex-col p-7 md:p-10 lg:col-start-3 lg:row-start-1 lg:row-span-2"
          >
            <p className="font-mono text-xs text-muted">{connect.kicker}</p>
            <h2 className="text-card mt-3 font-extrabold">{connect.title}</h2>
            <a
              href={connect.href}
              className="btn btn-ghost mt-auto w-full justify-center pt-3 md:w-auto"
            >
              {connect.cta} ↗
            </a>
          </Reveal>

          {/* monograma */}
          <Reveal
            as="article"
            delay={80}
            className="card flex min-h-32 items-center justify-center p-7 lg:col-start-1 lg:row-start-2"
          >
            <span className="font-serif text-7xl italic leading-none">
              {monogram.letters}
            </span>
          </Reveal>

          {/* present */}
          <Reveal
            as="article"
            delay={100}
            className="card bg-paper p-7 text-ink md:p-9 lg:col-start-2 lg:row-start-2"
          >
            <h2 className="font-serif text-3xl italic">{present.title}</h2>
            <p className="mt-3 leading-relaxed text-ink/75">{present.body}</p>
          </Reveal>

          {/* stats */}
          <div className="grid gap-4 md:col-span-2 md:grid-cols-2 lg:col-span-1 lg:col-start-1 lg:row-start-3 lg:row-span-2 lg:grid-cols-1 lg:grid-rows-2">
            {stats.map((stat, i) => (
              <Reveal
                as="article"
                key={stat.label}
                delay={i * 60}
                className="card flex min-h-28 flex-col items-center justify-center gap-1 py-8"
              >
                <b
                  className={`font-mono text-4xl leading-none ${
                    stat.accent ? "text-lime" : "text-fg"
                  }`}
                >
                  {stat.value}
                </b>
                <span className="mono mt-2">{stat.label}</span>
              </Reveal>
            ))}
          </div>

          {/* stack */}
          <Reveal
            as="article"
            delay={60}
            className="card p-7 md:p-9 lg:col-start-2 lg:row-start-3 lg:row-span-2"
          >
            <div className="tag">{stack.tag}</div>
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

          {/* awards */}
          <Reveal
            as="article"
            id="awards"
            delay={120}
            className="card flex flex-col p-7 scroll-mt-24 md:p-9 lg:col-start-3 lg:row-start-3 lg:row-span-2"
          >
            <div className="tag">{awards.tag}</div>
            <div className="mt-auto pt-8">
              <p className="font-mono text-sm text-muted">{awards.year}</p>
              <p className="text-card mt-2 font-extrabold">{awards.title}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
