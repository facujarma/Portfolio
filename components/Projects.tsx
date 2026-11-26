import { projects } from "@/lib/content";
import { Reveal } from "./Reveal";

export function Projects() {
  return (
    <section id="work" className="border-t border-line py-24">
      <div className="shell">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
          <h2 className="text-section font-extrabold uppercase">Selected work</h2>
        </div>

        {projects.map((project) => (
          <Reveal
            as="article"
            key={project.number}
            className="group grid gap-6 border-t border-line py-10 lg:grid-cols-[8rem_1fr_24rem] lg:items-center lg:gap-10 lg:py-12"
          >
            <span className="font-mono text-2xl text-line transition-colors group-hover:text-lime lg:text-4xl">
              {project.number}
            </span>

            <div>
              <h3 className="text-title font-mono uppercase">{project.title}</h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>

              <p className="mt-5 max-w-prose leading-relaxed text-muted">
                {project.body}
              </p>

              <a
                href={project.href}
                className="mt-7 inline-flex items-stretch overflow-hidden rounded-lg border border-line transition-colors hover:border-lime"
              >
                <span className="px-6 py-4 font-mono text-xs uppercase tracking-widest">
                  Ver proyecto
                </span>
                <i className="grid w-12 place-items-center bg-panel2 not-italic text-lime">
                  ↗
                </i>
              </a>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-card border border-line transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:rotate-0 group-hover:scale-[1.02] -rotate-2">
              <div className={`absolute inset-3 rounded-lg thumb tone-${project.tone}`} />
              <div className="absolute inset-6 rounded-md border border-white/15 bg-base/50 backdrop-blur-sm" />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
