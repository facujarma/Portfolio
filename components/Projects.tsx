import { work } from "@/lib/content";
import { Reveal } from "./Reveal";

export function Projects() {
  return (
    <section id="work" className="scroll-mt-24 border-t border-line py-20 md:py-28">
      <div className="shell">
        <h2 className="text-section font-black uppercase">{work.title}</h2>

        <div className="mt-12 md:mt-16">
          {work.rows.map((row) => (
            <Reveal
              as="article"
              key={row.number}
              className="group grid grid-cols-[auto_1fr] items-start gap-5 border-t border-line py-10 md:grid-cols-[4rem_1fr_15rem] md:gap-8 md:py-12"
            >
              <span className="font-mono text-sm text-muted transition-colors group-hover:text-lime">
                {row.number}
              </span>

              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-title font-semibold uppercase">
                    {row.title}
                  </h3>
                  <span className="chip chip-sm">{row.period}</span>
                </div>

                {"role" in row && row.role && (
                  <p className="mono mt-3 text-fg/55">{row.role}</p>
                )}

                {"summary" in row && row.summary && (
                  <p className="mt-4 max-w-prose leading-relaxed text-muted">
                    {row.summary}
                  </p>
                )}

                <ul className="mt-4 flex flex-col gap-2">
                  {row.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex max-w-prose gap-3 text-sm leading-relaxed text-muted"
                    >
                      <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-lime/70" />
                      {bullet}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {row.tech.map((tech) => (
                    <span key={tech} className="chip chip-sm">
                      {tech}
                    </span>
                  ))}
                </div>

                {"href" in row && row.href && (
                  <a
                    href={row.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline mt-7"
                  >
                    Visit project ↗
                  </a>
                )}
              </div>

              <div className="col-span-2 aspect-[1.7] w-full rounded-sm bg-thumb md:col-span-1" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
