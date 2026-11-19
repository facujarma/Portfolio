import { AwardsCard } from "@/components/AwardsCard";
import { BentoGrid } from "@/components/BentoGrid";
import { ConnectRow } from "@/components/ConnectRow";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { StoryCard } from "@/components/StoryCard";

export default function Home() {
  return (
    <main className="relative overflow-x-clip bg-ink text-fg">
      <Nav />

      <div className="relative z-10">
        <Hero />

        <div className="shell space-y-4 pb-24 md:pb-[120px]">
          <BentoGrid />
          <ConnectRow />
          <StoryCard />
          <AwardsCard />
          {/*
            Próxima sección: proyectos.
            Pendiente de diseño en Figma — no implementar todavía.
          */}
        </div>
      </div>
    </main>
  );
}
