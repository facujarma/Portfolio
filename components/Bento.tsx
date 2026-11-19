import { about, awards, contact, monogram, note, stack, stats, terminal } from "@/lib/content";
import { Reveal } from "./Reveal";

function Tag({ children }: { children: string }) {
  return <div className="tag">{children}</div>;
}

export function Bento() {
  return (
    <section id="about" className="pb-24 md:pb-24">
      <div className="shell">
        <div className="mb-7 flex items-center gap-3.5">
          <span className="mono text-lime">01 —</span>
          <span className="h-px w-16 bg-line" />
          <span className="mono">about</span>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* about */}
          <Reveal
            as="article"
            className="card flex min-h-[340px] flex-col p-8 lg:col-span-6 lg:min-h-[376px]"
          >
            <div className="flex items-center justify-between gap-4">
              <Tag>{about.tag}</Tag>
              <span className="rotate-3 rounded-full border border-line bg-panel2 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                {about.pill}
              </span>
            </div>
            <h3 className="mt-[18px] text-[34px] font-extrabold leading-[1.04] tracking-[-0.035em] md:text-[46px]">
              {about.title}
            </h3>
            <p className="mt-4 max-w-[400px] text-[16px] leading-[1.6] text-muted">
              {about.body}
            </p>
          </Reveal>

          {/* terminal */}
          <Reveal
            as="article"
            delay={60}
            className="card min-h-[300px] bg-[#080A0E] lg:col-span-3 lg:min-h-[376px]"
          >
            <div className="flex gap-[7px] px-[18px] py-4">
              <i className="block size-2 rounded-full bg-[#FF5F57]" />
              <i className="block size-2 rounded-full bg-[#FEBC2E]" />
              <i className="block size-2 rounded-full bg-[#28C840]" />
            </div>
            <pre className="px-5 pt-1 font-mono text-[12px] leading-[2.1] text-[#C9CEDA]">
              {terminal.map((line) => (
                <span key={line.cmd} className="block">
                  <b className="font-normal text-lime">{line.cmd}</b>
                  {"\n"}
                  {line.out}
                </span>
              ))}
              <span className="text-lime motion-safe:animate-pulse">▌</span>
            </pre>
          </Reveal>

          {/* monograma */}
          <Reveal
            as="article"
            delay={120}
            className="card flex min-h-[260px] flex-col items-center justify-center gap-1.5 bg-panel2 text-center lg:col-span-3 lg:min-h-[376px]"
          >
            <div className="font-serif text-[130px] italic leading-[0.9] tracking-[-0.04em]">
              {monogram.letters}
            </div>
            <div className="font-mono text-[12px] uppercase tracking-[0.14em] text-lime">
              {monogram.role}
            </div>
            <div className="absolute bottom-[26px] font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              {monogram.status}
            </div>
          </Reveal>

          {/* stack con tags inclinadas */}
          <Reveal
            as="article"
            className="card min-h-[300px] p-7 lg:col-span-4 lg:min-h-[368px]"
          >
            <Tag>{stack.tag}</Tag>
            <h3 className="mt-3 text-[26px] font-semibold leading-tight tracking-[-0.02em]">
              {stack.title}
            </h3>

            <div className="mt-6 flex flex-wrap gap-2 lg:mt-[22px] lg:block lg:h-[170px]">
              {stack.items.map((item) => (
                <span
                  key={item.label}
                  className={`tag-abs inline-flex cursor-default items-center rounded-full border px-4 py-[9px] font-mono text-[12px] uppercase tracking-[0.04em] transition-colors hover:!rotate-0 hover:bg-lime hover:text-ink ${
                    item.accent
                      ? "border-lime bg-lime text-ink"
                      : "border-line bg-panel2 text-fg"
                  }`}
                  style={
                    {
                      "--t": `${item.top}px`,
                      "--l": `${item.left}px`,
                      transform: `rotate(${item.rot}deg)`,
                    } as React.CSSProperties
                  }
                >
                  {item.label}
                </span>
              ))}
            </div>
          </Reveal>

          {/* nota de papel */}
          <Reveal
            as="article"
            delay={60}
            className="card min-h-[300px] bg-paper p-8 text-ink lg:col-span-4 lg:min-h-[368px]"
          >
            <span className="absolute -top-3 left-1/2 h-[26px] w-[120px] -translate-x-1/2 -rotate-3 bg-white/40" />
            <div className="font-mono text-[12px] uppercase tracking-[0.12em] text-[#7A7365]">
              {note.label}
            </div>
            <h3 className="mt-2.5 font-serif text-[34px] font-normal italic leading-none">
              {note.title}
            </h3>
            <p className="mt-3.5 text-[15px] leading-[1.55] text-[#3D382F]">
              {note.body}
            </p>
          </Reveal>

          {/* stats */}
          <div className="grid gap-4 lg:col-span-4 lg:min-h-[368px] lg:grid-rows-2">
            {stats.map((stat, i) => (
              <Reveal
                as="article"
                key={stat.label}
                delay={i * 60}
                className="card flex min-h-[140px] flex-col items-center justify-center gap-2.5 py-8"
              >
                <b
                  className={`font-mono text-[52px] leading-none tracking-[-0.03em] ${
                    stat.accent ? "text-lime" : "text-fg"
                  }`}
                >
                  {stat.value}
                </b>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  {stat.label}
                </span>
              </Reveal>
            ))}
          </div>

          {/* contacto */}
          <Reveal
            as="article"
            className="card flex min-h-[260px] flex-col p-8 lg:col-span-8 lg:min-h-[324px]"
          >
            <Tag>{contact.tag}</Tag>
            <h3 className="mt-[18px] text-[32px] font-extrabold leading-tight tracking-[-0.035em] md:text-[40px]">
              {contact.title}
            </h3>
            <p className="mt-2.5 text-[16px] text-muted">{contact.body}</p>
            <div className="mt-auto flex items-center gap-6 pt-8">
              <a
                href={`mailto:${contact.email}`}
                className="border-b border-line pb-1 font-mono text-[15px] text-fg transition-colors hover:border-lime hover:text-lime"
              >
                {contact.email}
              </a>
              <a
                href={`mailto:${contact.email}`}
                aria-label="Escribime"
                className="ml-auto grid size-16 place-items-center rounded-full bg-lime text-[26px] text-ink transition-transform hover:rotate-45"
              >
                ↗
              </a>
            </div>
          </Reveal>

          {/* awards */}
          <Reveal
            as="article"
            id="awards"
            delay={60}
            className="card flex min-h-[260px] scroll-mt-28 flex-col p-7 lg:col-span-4 lg:min-h-[324px]"
          >
            <Tag>{awards.tag}</Tag>
            <h3 className="mt-3 text-[22px] font-semibold leading-tight tracking-[-0.02em]">
              {awards.title}
            </h3>
            <div className="mt-auto flex flex-col gap-2.5">
              <div className="font-serif text-[38px] leading-none tracking-[-0.02em]">
                {awards.year}
              </div>
              <span className="self-start rounded-full bg-lime px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink">
                {awards.badge}
              </span>
              <div className="text-[13px] text-muted">{awards.note}</div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
