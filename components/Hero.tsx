import { site } from "@/lib/content";
import { BlueBars } from "./BlueBars";
import { Reveal } from "./Reveal";

function ScrollCue() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
    >
      <span className="t-label font-medium text-muted/70">Scroll</span>
      <svg
        viewBox="0 0 20 20"
        className="size-4 animate-bounce text-muted/70"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 7.5 10 13.5 16 7.5" />
      </svg>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[340px] items-end pb-16 pt-12 md:min-h-[600px] md:pb-[140px] md:pt-0"
    >
      <div aria-hidden className="absolute inset-0 hidden lg:block">
        <div className="shell relative h-full">
          <BlueBars />
        </div>
      </div>

      <div className="shell relative z-10">
        <div className="md:pl-1">
          <Reveal>
            <p className="h-eyebrow font-serif italic text-muted">
              {site.eyebrow}
            </p>
            <h1 className="h-display font-medium italic text-white">
              {site.name}
            </h1>
            <p className="h-role mt-1 font-extralight italic text-white/90">
              {site.role}
            </p>
          </Reveal>
        </div>
      </div>

      <ScrollCue />
    </section>
  );
}
