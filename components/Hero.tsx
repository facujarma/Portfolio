import { hero } from "@/lib/content";
import { Reveal } from "./Reveal";

const BAR_GRADIENT =
  "linear-gradient(to bottom, #0B0D12, #0A1F52 62%, rgba(46,91,255,0.9))";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-20 pt-16 md:pb-[120px] md:pt-[120px]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-0 hidden h-[816px] w-[428px] lg:block"
      >
        <div
          className="absolute bottom-0 right-[285px] h-[560px] w-[143px]"
          style={{ background: BAR_GRADIENT }}
        />
        <div
          className="absolute bottom-0 right-[142px] h-[660px] w-[143px]"
          style={{ background: BAR_GRADIENT }}
        />
        <div
          className="absolute bottom-0 right-0 h-[816px] w-[142px]"
          style={{ background: BAR_GRADIENT }}
        />
      </div>

      <div className="shell relative">
        <Reveal>
          <div className="inline-flex items-center gap-3 rounded-full border border-line bg-panel px-[18px] py-[10px]">
            <span className="size-1.5 rounded-full bg-lime shadow-[0_0_12px_#D8FF3E]" />
            <span className="mono">{hero.badge}</span>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <h1 className="h-hero mt-10 md:mt-14">
            {hero.titleTop}
            <em className="block font-serif font-normal normal-case italic tracking-[-0.02em]">
              {hero.titleBottom}
            </em>
          </h1>
        </Reveal>

        <Reveal delay={140}>
          <p className="mt-8 max-w-[520px] text-[17px] leading-[1.65] text-muted md:mt-12">
            {hero.sub}
          </p>

          <div className="relative mt-9 flex flex-wrap items-center gap-4 md:mt-10">
            <a
              href={hero.primary.href}
              className="inline-flex h-[52px] items-center rounded-full bg-lime px-7 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ink transition-transform hover:-translate-y-0.5"
            >
              {hero.primary.label} ↗
            </a>
            <a
              href={hero.secondary.href}
              className="inline-flex h-[52px] items-center rounded-full border border-line px-7 font-mono text-[11px] uppercase tracking-[0.12em] text-fg transition-colors hover:border-fg"
            >
              {hero.secondary.label}
            </a>

            <div className="pointer-events-none absolute left-[420px] top-[-70px] hidden -rotate-[7deg] rounded-[6px] bg-paper px-5 py-2.5 text-center text-ink shadow-[0_18px_40px_-18px_rgba(0,0,0,0.9)] xl:block">
              <b className="block font-mono text-[14px] uppercase tracking-[0.1em]">
                {hero.sticker.top}
              </b>
              <span className="font-serif text-[15px] italic text-[#5A5347]">
                {hero.sticker.bottom}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
