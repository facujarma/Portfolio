import { site } from "@/lib/content";
import { Reveal } from "./Reveal";

export function ConnectRow() {
  return (
    <div className="grid gap-6 md:grid-cols-[689fr_475fr]">
      <Reveal
        as="article"
        delay={40}
        className="rounded-[20px] border-2 border-line bg-ink px-6 pb-10 pt-14 md:min-h-[278px] md:px-[67px] md:pb-[24px] md:pt-[109px]"
      >
        <h2 className="t-lead font-normal text-white">{site.intro.title}</h2>
        <p className="t-body mt-4 max-w-[527px] font-normal text-muted">
          {site.intro.body}
        </p>
      </Reveal>

      <Reveal
        as="article"
        delay={120}
        className="flex flex-col items-start rounded-[20px] border-2 border-line bg-ink px-6 pb-10 pt-12 md:min-h-[278px] md:px-[33px] md:pb-6 md:pt-[60px]"
      >
        <p className="t-body font-normal leading-[30px] text-muted">
          {site.connect.kicker}
        </p>
        <h2 className="h-section font-semibold text-white">
          {site.connect.title}
        </h2>
        <a
          href={site.connect.ctaHref}
          className="t-body mt-auto inline-flex h-[55px] w-full max-w-[348px] items-center justify-center rounded-[40px] border-2 border-line bg-ink font-extralight text-white transition-colors hover:border-accent hover:text-accent md:mt-[39px]"
        >
          {site.connect.ctaLabel}
        </a>
      </Reveal>
    </div>
  );
}
