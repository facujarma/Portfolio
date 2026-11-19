import { site } from "@/lib/content";
import { Reveal } from "./Reveal";

export function Tag({ name }: { name: string }) {
  return (
    <p className="t-tag font-extralight">
      <span className="text-fg">&lt;</span>
      <span className="text-accent">{name}</span>
      <span className="text-white">/</span>
      <span className="text-fg">&gt;</span>
    </p>
  );
}

const card =
  "rounded-[20px] border-2 border-line bg-ink p-6 md:p-8";

export function BentoGrid() {
  return (
    <section id="about" className="grid gap-4 md:grid-cols-3">
      <Reveal
        as="article"
        className={`${card} md:col-span-2 md:min-h-[236px]`}
      >
        <Tag name="education" />
        <ul className="mt-6 space-y-4">
          {site.education.map((item) => (
            <li
              key={`${item.period}-${item.place}`}
              className="t-body grid grid-cols-1 gap-x-8 font-extralight text-fg sm:grid-cols-[150px_1fr]"
            >
              <span className="text-muted">{item.period}</span>
              <span>{item.place}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal as="article" delay={80} className={`${card} md:min-h-[236px]`}>
        <Tag name="extracurricular" />
        {site.extracurricular.length > 0 ? (
          <ul className="mt-6 space-y-4">
            {site.extracurricular.map((item) => (
              <li key={item} className="t-body font-extralight text-fg">
                {item}
              </li>
            ))}
          </ul>
        ) : (
          <p className="t-body mt-6 font-extralight text-muted/40">
            {site.emptyLabel}
          </p>
        )}
      </Reveal>

      <Reveal
        as="article"
        id="contact"
        delay={120}
        className={`${card} scroll-mt-28 md:col-span-3`}
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
          <Tag name="contact" />
          <ul className="flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center md:gap-x-10 md:gap-y-2">
            {site.contact.map((item) => (
              <li key={item.label} className="t-body font-extralight">
                <a
                  href={item.href}
                  className={`break-words transition-colors hover:text-accent [overflow-wrap:anywhere] ${
                    item.underline
                      ? "underline decoration-solid underline-offset-4"
                      : ""
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
