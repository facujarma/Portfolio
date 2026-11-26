import { hero } from "@/lib/content";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-20 pt-24 md:pb-32 md:pt-40"
    >
      {/* bloque azul: proporción del contenedor, pegado al borde derecho */}
      <div aria-hidden className="hero-block" />

      <div className="shell relative">
        <div className="flex items-start justify-between gap-10">
          <Reveal>
            <p className="text-role font-serif italic text-muted">
              {hero.eyebrow}
            </p>
            <h1 className="text-hero mt-3 font-black uppercase">{hero.name}</h1>
            <p className="text-role mt-3 font-serif italic text-muted">
              {hero.role}
            </p>
          </Reveal>

          <div className="sticker mt-2 hidden shrink-0 md:block">
            <b>{hero.sticker.top}</b>
            <span>{hero.sticker.bottom}</span>
          </div>
        </div>

        <Reveal delay={100}>
          <div className="mt-14 flex flex-wrap items-center gap-3">
            <a href={hero.primary.href} className="btn btn-primary">
              {hero.primary.label} ↗
            </a>
            <a href={hero.secondary.href} className="btn btn-ghost-accent">
              {hero.secondary.label}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
