import { hero } from "@/lib/content";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden py-16 md:py-28 lg:py-32"
    >
      {/* franjas decorativas: proporciones, no alturas fijas */}
      <div aria-hidden className="hero-bars">
        <span />
        <span />
        <span />
      </div>

      <div className="shell relative">
        <Reveal>
          <div className="inline-flex items-center gap-3 rounded-pill border border-line bg-panel px-5 py-2.5">
            <span className="size-1.5 rounded-full bg-lime shadow-[0_0_12px_var(--color-lime)]" />
            <span className="mono">{hero.badge}</span>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <h1 className="text-hero mt-10 font-extrabold uppercase md:mt-14">
            {hero.titleTop}
            <em className="block font-serif font-normal normal-case italic">
              {hero.titleBottom}
            </em>
          </h1>
        </Reveal>

        <Reveal delay={140}>
          <p className="mt-8 max-w-prose text-lg leading-relaxed text-muted md:mt-12">
            {hero.sub}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href={hero.primary.href} className="btn btn-primary">
              {hero.primary.label} ↗
            </a>
            <a href={hero.secondary.href} className="btn btn-ghost">
              {hero.secondary.label}
            </a>

            <div className="sticker ml-auto hidden xl:block">
              <b>{hero.sticker.top}</b>
              <span>{hero.sticker.bottom}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
