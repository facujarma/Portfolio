"use client";

import { useEffect, useRef } from "react";
import { story } from "@/lib/content";

const HIGHLIGHT = new Set(
  story.highlight.map((w) => w.toLowerCase().replace(/[.,]/g, "")),
);

export function Story() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const ruleRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;

    const spans = Array.from(el.querySelectorAll<HTMLElement>("[data-w]"));
    if (!spans.length) return;

    let raf = 0;
    const tick = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 cuando asoma abajo, 1 cuando su final pasó el 45% superior
      const start = vh;
      const end = vh * 0.45 - r.height;
      const p = Math.min(1, Math.max(0, (start - r.top) / (start - end)));
      const n = Math.round(p * spans.length);

      spans.forEach((s, i) => {
        s.dataset.on = i < n ? "1" : "0";
      });
      if (ruleRef.current) {
        ruleRef.current.style.setProperty("--p", `${p * 100}%`);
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
    <section id="story" className="scroll-mt-24 border-t border-line py-24 md:py-28">
      <div className="shell max-w-4xl">
        <p className="mono">{story.label}</p>

        <div className="mt-6 grid grid-cols-[3px_1fr] gap-5 md:gap-6">
          <i
            ref={ruleRef}
            className="relative block w-[3px] rounded-full bg-line after:absolute after:left-0 after:top-0 after:h-[var(--p,0%)] after:w-full after:rounded-full after:bg-lime"
          />
          <p ref={textRef} className="text-story">
            {story.text.split(/\s+/).map((word, i) => {
              const clean = word.toLowerCase().replace(/[.,]/g, "");
              const hl = HIGHLIGHT.has(clean);
              return (
                <span
                  key={`${word}-${i}`}
                  data-w=""
                  data-on="0"
                  className={`transition-colors duration-500 data-[on='0']:text-line ${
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
