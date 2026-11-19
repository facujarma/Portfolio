import { site } from "@/lib/content";
import { Reveal } from "./Reveal";

const card = "rounded-[20px] border-2 border-line bg-ink p-6 md:p-8";

export function ConnectRow() {
  return (
    <div className="grid gap-4 md:grid-cols-[1.55fr_1fr]">
      <Reveal
        as="article"
        delay={40}
        className={`${card} flex flex-col justify-center md:min-h-[232px]`}
      >
        <h2 className="t-lead font-medium text-white">{site.intro.title}</h2>
        <p className="t-body mt-3 max-w-[46ch] font-extralight text-muted">
          {site.intro.body}
        </p>
      </Reveal>

      <Reveal
        as="article"
        delay={120}
        className={`${card} flex flex-col items-start md:min-h-[232px]`}
      >
        <p className="t-label font-medium text-muted">
          {site.connect.kicker}
        </p>
        <h2 className="h-section mt-2 font-semibold text-white">
          {site.connect.title}
        </h2>
        <a
          href={site.connect.ctaHref}
          className="t-body mt-auto inline-flex h-[48px] items-center justify-center rounded-full border-2 border-line px-8 font-extralight text-white transition-colors hover:border-accent hover:text-accent md:mt-8"
        >
          {site.connect.ctaLabel}
        </a>
      </Reveal>
    </div>
  );
}
