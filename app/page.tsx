import { Bento } from "@/components/Bento";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Projects } from "@/components/Projects";
import { Story } from "@/components/Story";

export default function Home() {
  return (
    <main className="relative overflow-x-clip bg-base text-fg">
      <Nav />
      <Hero />
      <Bento />
      <Story />
      <Projects />
      <Footer />
    </main>
  );
}
