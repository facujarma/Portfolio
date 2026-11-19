import { site } from "@/lib/content";
import { Reveal } from "./Reveal";

export function AwardsCard() {
  return (
    <Reveal
      as="section"
      id="awards"
      className="scroll-mt-24 rounded-[20px] border-2 border-line bg-ink p-6 md:p-8"
    >
      <h2 className="h-section font-semibold text-white">Awards</h2>

      {site.awards.length > 0 ? (
        <ul className="mt-6 space-y-4">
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
      ) : (
        <p className="t-body mt-6 font-extralight text-muted/40">
          {site.emptyLabel}
        </p>
      )}
    </Reveal>
  );
}
