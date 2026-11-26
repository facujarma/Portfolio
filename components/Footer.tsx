import { footer } from "@/lib/content";

export function Footer() {
  return (
    <footer id="contact" className="scroll-mt-24 border-t border-line pb-10 pt-20 md:pt-32">
      <div className="shell">
        <h2 className="text-footer font-black uppercase">
          {footer.top}
          <em className="block font-serif font-normal normal-case italic">
            {footer.bottom}
          </em>
        </h2>

        <nav className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-6">
          {footer.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-mono text-sm text-fg transition-colors hover:text-lime"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
