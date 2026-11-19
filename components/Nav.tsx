"use client";

import { useEffect, useState } from "react";
import { nav, site } from "@/lib/content";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const ids = nav.map((item) => item.href.slice(1));
    let raf = 0;

    const measure = () => {
      const y = window.scrollY + 160;
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = `#${id}`;
      }
      // Si la página no puede scrollear más, marcamos la última sección.
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 4;
      if (atBottom && ids.length > 0) current = `#${ids[ids.length - 1]}`;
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
    <header className="sticky top-0 z-30 border-b border-line/70 bg-ink/80 backdrop-blur-md">
      <div className="shell flex h-[72px] items-center justify-between">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="t-body font-serif italic text-muted transition-colors hover:text-fg"
        >
          {site.navLabel}
        </a>

        <nav aria-label="Secciones" className="hidden items-center gap-9 md:flex">
          {nav.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "true" : undefined}
                className={`t-label font-medium transition-colors ${
                  isActive ? "text-accent" : "text-muted hover:text-fg"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
          className="flex size-9 items-center justify-center rounded-full border border-line text-fg md:hidden"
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
        className={`overflow-hidden border-t border-line/70 bg-nav transition-[max-height] duration-300 md:hidden ${
          open ? "max-h-72" : "max-h-0 border-t-0"
        }`}
      >
        <nav aria-label="Secciones" className="shell flex flex-col py-2">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="t-body border-b border-line/40 py-3 font-extralight text-muted last:border-0 hover:text-fg"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
