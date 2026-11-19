import { site } from "@/lib/content";
import { Reveal } from "./Reveal";

export function AwardsCard() {
  return (
    <Reveal
      as="section"
      className="rounded-[20px] border-2 border-line bg-ink px-6 pb-12 pt-14 md:min-h-[449px] md:w-[689px] md:px-[67px] md:pb-16 md:pt-[71px]"
    >
      <h2 className="h-section font-semibold text-white">Awards</h2>

      {site.awards.length > 0 && (
        <ul className="mt-8 space-y-5 md:mt-10">
          {site.awards.map((award) => (
            <li key={`${award.title}-${award.year}`} className="t-body">
              <span className="font-normal text-white">{award.title}</span>
              {award.detail && (
                <span className="text-muted"> — {award.detail}</span>
              )}
              <span className="ml-2 font-extralight text-muted">
                {award.year}
              </span>
            </li>
          ))}
        </ul>
      )}
    </Reveal>
  );
}
