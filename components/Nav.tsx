import { nav, site } from "@/lib/content";

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-base/80 backdrop-blur-lg">
      <div className="shell flex items-center justify-between py-5">
        <div className="flex items-center gap-3">
          <span className="size-2 rounded-full bg-lime shadow-[0_0_10px_var(--color-lime)]" />
          <span className="mono">
            Status: <span className="text-fg/70">{site.status}</span>
          </span>
        </div>

        <nav aria-label="Secciones" className="flex items-center gap-6 md:gap-8">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-xs text-muted transition-colors hover:text-fg"
            >
              <span className="text-fg/40">{item.index}</span> {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
