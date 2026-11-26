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
              className="group grid grid-cols-[auto_1fr] items-start gap-5 border-t border-line py-10 md:grid-cols-[4rem_1fr_16rem] md:py-12 md:items-center md:gap-8"
            >
              <span className="font-mono text-sm text-muted transition-colors group-hover:text-lime">
                {row.number}
              </span>

              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-title font-semibold uppercase">
                    {row.title}
                  </h3>
                  <span className="chip">{row.category}</span>
                </div>

                <p className="mt-4 max-w-prose text-sm leading-relaxed text-muted">
                  {row.body}
                </p>

                <a href={row.href} className="btn btn-outline mt-6">
                  Visit project ↗
                </a>
              </div>

              <div className="col-span-2 aspect-[1.7] w-full rounded-sm bg-thumb md:col-span-1" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
