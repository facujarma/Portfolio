import { site } from "@/lib/content";

export function Nav() {
  return (
    <header className="sticky top-0 z-20 h-[70px] bg-nav/95 backdrop-blur-sm">
      <div className="mx-auto flex h-full w-full max-w-[1280px] items-center px-6 md:px-[46px]">
        <a
          href="#top"
          className="font-serif t-body italic text-muted transition-colors hover:text-fg"
        >
          {site.navLabel}
        </a>
      </div>
    </header>
  );
}
