import { site } from "@/lib/content";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section className="flex min-h-[300px] items-end pb-12 pt-12 md:min-h-[707px] md:pb-[173px] md:pt-0">
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-[46px]">
        <div className="md:pl-[67px]">
          <Reveal>
            <p className="h-eyebrow font-serif italic text-muted">
              {site.eyebrow}
            </p>
            <h1 className="h-display font-medium italic text-white">
              {site.name}
            </h1>
            <p className="h-role font-extralight italic text-white">
              {site.role}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
