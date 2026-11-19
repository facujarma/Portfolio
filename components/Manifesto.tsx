"use client";

import { useEffect, useRef } from "react";
import { manifesto } from "@/lib/content";

const HIGHLIGHT = new Set(
  manifesto.highlight.map((w) => w.toLowerCase().replace(/[.,]/g, "")),
);

export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const markerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const spans = Array.from(el.querySelectorAll<HTMLElement>("[data-w]"));
    if (!spans.length) return;

    let raf = 0;
    const tick = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 cuando el párrafo asoma abajo, 1 cuando su final pasa el 45% superior
      const start = vh;
      const end = vh * 0.45 - r.height;
      const p = Math.min(1, Math.max(0, (start - r.top) / (start - end)));
      const n = Math.round(p * spans.length);

      spans.forEach((s, i) => {
        s.dataset.on = i < n ? "1" : "0";
      });
      if (markerRef.current) {
        markerRef.current.style.setProperty("--p", `${p * 100}%`);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="craft" className="scroll-mt-24 border-t border-line py-24 md:py-[140px]">
      <div className="shell grid gap-10 md:grid-cols-[120px_1fr]">
        <div className="mono sticky top-[120px] h-fit">
          {manifesto.index}
          <i
            ref={markerRef}
            className="relative mt-[18px] block h-[120px] w-px bg-line after:absolute after:left-0 after:top-0 after:h-[var(--p,0%)] after:w-px after:bg-lime"
          />
        </div>

        <div>
          <p ref={ref} className="h-manifesto max-w-[1040px]">
            {manifesto.text.split(/\s+/).map((word, i) => {
              const clean = word.toLowerCase().replace(/[.,]/g, "");
              const hl = HIGHLIGHT.has(clean);
              return (
                <span
                  key={`${word}-${i}`}
                  data-w=""
                  data-on="0"
                  className={`transition-colors duration-[450ms] data-[on='0']:text-[#3B414D] ${
                    hl ? "data-[on='1']:text-lime" : "data-[on='1']:text-fg"
                  }`}
                >
                  {word}{" "}
                </span>
              );
            })}
          </p>
        </div>
      </div>
    </section>
  );
}
