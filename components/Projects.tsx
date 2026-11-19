import { projects } from "@/lib/content";
import { Reveal } from "./Reveal";

export function Projects() {
  return (
    <section id="work" className="scroll-mt-24 border-t border-line py-24 md:py-[140px]">
      <div className="shell">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-10 md:mb-16">
          <h2 className="h-section">
            Selected work
          </h2>
        </div>

        {projects.map((project) => (
          <Reveal
            as="article"
            key={project.number}
            className="group grid gap-6 border-t border-line py-10 lg:grid-cols-[120px_1fr_380px] lg:items-center lg:gap-10 lg:py-14"
          >
            <div className="font-mono text-[28px] leading-none text-[#3B414D] transition-colors group-hover:text-lime lg:text-[44px]">
              {project.number}
            </div>

            <div>
              <h3 className="font-mono text-[22px] uppercase tracking-[0.02em] md:text-[26px]">
                {project.title}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-line px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="mt-5 max-w-[520px] text-[15px] leading-[1.65] text-muted">
                {project.body}
              </p>

              <a
                href={project.href}
                className="mt-7 inline-flex items-stretch overflow-hidden rounded-[8px] border border-line transition-colors hover:border-lime"
              >
                <span className="px-[22px] py-4 font-mono text-[11px] uppercase tracking-[0.1em] text-fg">
                  Ver proyecto
                </span>
                <i className="grid w-[52px] place-items-center bg-panel2 not-italic text-lime">
                  ↗
                </i>
              </a>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-[16px] border border-line bg-panel transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] [transform:rotate(-2.5deg)] group-hover:[transform:rotate(0deg)_scale(1.02)]">
              <div
                className="absolute inset-3 rounded-[10px]"
                style={{ background: project.gradient }}
              />
              <div className="absolute inset-[26px] rounded-[8px] border border-white/15 bg-base/55 backdrop-blur-[4px]" />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
