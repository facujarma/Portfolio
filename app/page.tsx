import { AboutCard } from "@/components/AboutCard";
import { AwardsCard } from "@/components/AwardsCard";
import { BlueBars } from "@/components/BlueBars";
import { ConnectRow } from "@/components/ConnectRow";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { StoryCard } from "@/components/StoryCard";

export default function Home() {
  return (
    <main id="top" className="relative overflow-x-clip bg-ink text-fg">
      <BlueBars />
      <Nav />

      <div className="relative z-10">
        <Hero />

        <div className="mx-auto w-full max-w-[1280px] space-y-6 px-6 pb-24 md:px-[46px] md:pb-[120px]">
          <AboutCard />
          <ConnectRow />
          <StoryCard />
          <AwardsCard />
        </div>
      </div>
    </main>
  );
}
