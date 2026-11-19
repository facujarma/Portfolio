"use client";

import { useEffect, useState } from "react";
import { nav, site } from "@/lib/content";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const ids = nav.map((item) => item.href.slice(1));
    let raf = 0;

    const measure = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);

      const y = window.scrollY + 220;
      const marks = ids
        .map((id) => {
          const el = document.getElementById(id);
          return el ? { href: `#${id}`, top: el.offsetTop } : null;
        })
        .filter((m): m is { href: string; top: number } => m !== null)
        .sort((a, b) => a.top - b.top);

      let current = "";
      for (const mark of marks) {
        if (mark.top <= y) current = mark.href;
      }
      if (window.scrollY + window.innerHeight >= doc.scrollHeight - 4) {
        current = marks.length ? marks[marks.length - 1].href : "";
      }
      setActive(current);
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-base/72 backdrop-blur-xl backdrop-saturate-150">
      <div
        className="absolute left-0 top-0 h-[2px] bg-lime transition-[width] duration-150"
        style={{ width: `${progress * 100}%` }}
        aria-hidden
      />

      <div className="shell flex h-[84px] items-center gap-4">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="font-serif text-[30px] italic leading-none transition-colors hover:text-lime"
        >
          {site.brand}
        </a>

        <span className="hidden h-[18px] w-px bg-line sm:block" />

        <span className="mono hidden sm:block">{site.who}</span>

        <nav
          aria-label="Secciones"
          className="ml-auto hidden items-center gap-8 lg:flex"
        >
          {nav.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "true" : undefined}
                className={`font-mono text-[12px] uppercase tracking-[0.1em] transition-colors ${
                  isActive
                    ? "text-fg underline decoration-lime decoration-1 underline-offset-[6px]"
                    : "text-muted hover:text-fg"
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href="#contact"
            className="rounded-full border border-lime px-5 py-[13px] font-mono text-[10px] uppercase tracking-[0.14em] text-lime transition-colors hover:bg-lime hover:text-ink"
          >
            {site.ctaLabel}
          </a>
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
          className="ml-auto flex size-9 items-center justify-center rounded-full border border-line text-fg lg:hidden"
        >
          <span className="relative block h-3.5 w-5">
            <span
              className={`absolute left-0 h-[1.5px] w-5 rounded-full bg-current transition-all ${
                open ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 h-[1.5px] w-5 rounded-full bg-current transition-all ${
                open ? "top-1.5 -rotate-45" : "top-2"
              }`}
            />
          </span>
        </button>
      </div>

      <div
        inert={!open}
        className={`overflow-hidden border-t border-line bg-panel transition-[max-height] duration-300 lg:hidden ${
          open ? "max-h-80" : "max-h-0 border-t-0"
        }`}
      >
        <nav aria-label="Secciones" className="shell flex flex-col py-2">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-line/60 py-3 font-mono text-[13px] uppercase tracking-[0.1em] text-muted last:border-0 hover:text-fg"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
