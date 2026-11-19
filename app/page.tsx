import { Bento } from "@/components/Bento";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Manifesto } from "@/components/Manifesto";
import { Nav } from "@/components/Nav";
import { Projects } from "@/components/Projects";

export default function Home() {
  return (
    <main className="relative overflow-x-clip bg-base text-fg">
      <Nav />
      <Hero />
      <Bento />
      <Projects />
      <Manifesto />
      <Footer />
    </main>
  );
}
