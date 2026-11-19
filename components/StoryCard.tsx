import { site } from "@/lib/content";
import { Reveal } from "./Reveal";

export function StoryCard() {
  return (
    <Reveal
      as="section"
      id="story"
      className="scroll-mt-28 rounded-[20px] border-2 border-line bg-ink p-6 md:p-8"
    >
      <h2 className="h-section font-semibold text-white">{site.story.title}</h2>
      <p className="t-lead mt-5 max-w-[68ch] font-extralight text-muted">
        {site.story.body}
      </p>
    </Reveal>
  );
}
