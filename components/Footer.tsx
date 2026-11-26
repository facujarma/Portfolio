import { footer } from "@/lib/content";

export function Footer() {
  return (
    <footer id="contact" className="scroll-mt-24 border-t border-line pb-12 pt-24">
      <div className="shell">
        <h2 className="text-footer font-extrabold uppercase">
          {footer.titleTop}
          <em className="block font-serif font-normal normal-case italic">
            {footer.titleBottom}
          </em>
        </h2>

        <div className="mt-14 flex flex-wrap items-end justify-between gap-10 border-t border-line pt-7">
          <div className="flex flex-wrap gap-7">
            {footer.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-mono text-[13px] text-fg transition-colors hover:text-lime"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#4E5563]">
            {footer.fine}
          </div>
        </div>
      </div>
    </footer>
  );
}
