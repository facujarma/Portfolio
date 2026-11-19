import { site } from "@/lib/content";
import { Reveal } from "./Reveal";

function Tag({ name }: { name: string }) {
  return (
    <p className="t-tag font-extralight">
      <span className="text-fg">&lt;</span>
      <span className="text-accent">{name}</span>
      <span className="text-white">/</span>
      <span className="text-fg">&gt;</span>
    </p>
  );
}

function ScrollCue() {
  return (
    <div className="flex items-center justify-center gap-2 pt-3.5 md:pt-[14px]">
      <span className="t-body font-extralight text-fg">Scroll</span>
      <svg
        aria-hidden
        viewBox="0 0 20 20"
        className="size-5 animate-bounce text-fg"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 7.5 10 13.5 16 7.5" />
      </svg>
    </div>
  );
}

export function AboutCard() {
  return (
    <Reveal
      as="section"
      className="rounded-[20px] border-2 border-line bg-ink px-6 pb-16 md:min-h-[955px] md:px-[67px] md:pb-[120px]"
    >
      <ScrollCue />

      <div className="grid gap-14 pt-14 md:grid-cols-[588px_1fr] md:gap-x-0 md:pt-[80px]">
        <div>
          <Tag name="education" />
          <ul className="mt-[27px] space-y-6 pl-0 md:pl-[19px]">
            {site.education.map((item) => (
              <li
                key={`${item.period}-${item.place}`}
                className="t-body grid grid-cols-1 gap-x-4 font-extralight text-fg sm:grid-cols-[187px_1fr]"
              >
                <span>{item.period}</span>
                <span>{item.place}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={site.extracurricular.length === 0 ? "hidden md:block" : undefined}>
          <Tag name="extracurricular" />
          {site.extracurricular.length > 0 && (
            <ul className="mt-[27px] space-y-6 pl-[19px]">
              {site.extracurricular.map((item) => (
                <li key={item} className="t-body font-extralight text-fg">
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="mt-16 md:mt-[78px]">
        <Tag name="contact" />
        <ul className="mt-[27px] space-y-6 pl-0 md:pl-[19px]">
          {site.contact.map((item) => (
            <li key={item.label} className="t-body font-extralight">
              <a
                href={item.href}
                className={
                  item.underline
                    ? "underline decoration-solid underline-offset-4 transition-colors hover:text-accent"
                    : "transition-colors hover:text-accent"
                }
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
