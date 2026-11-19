import { site } from "@/lib/content";
import { Reveal } from "./Reveal";

export function StoryCard() {
  return (
    <Reveal
      as="section"
      className="rounded-[20px] border-2 border-line bg-ink px-6 pb-16 pt-14 md:min-h-[714px] md:px-[67px] md:pb-[120px] md:pt-[71px]"
    >
      <h2 className="h-section font-semibold text-white">{site.story.title}</h2>
      <p className="t-lead mt-8 max-w-[1044px] font-normal text-white md:mt-[44px]">
        {site.story.body}
      </p>
    </Reveal>
  );
}
