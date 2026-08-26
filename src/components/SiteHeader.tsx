import Image from "next/image";

const links = [
  { href: "#concept", label: "Concept" },
  { href: "#event", label: "Event" },
  { href: "#offer", label: "Systems" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-30">
      <div className="pointer-events-auto border-b border-signal/15 bg-[linear-gradient(180deg,rgba(2,4,10,0.88),rgba(2,4,10,0.35)_75%,transparent)] backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 md:px-8 md:py-5">
          <a href="#top" className="group flex items-center gap-3">
            <span className="relative grid h-9 w-9 place-items-center overflow-hidden border border-signal/40 bg-ink/60">
              <Image
                src="/nsv-mark.png"
                alt=""
                width={36}
                height={36}
                className="h-7 w-7 object-contain"
              />
              <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(0,232,255,0.25),transparent)] opacity-0 transition group-hover:opacity-100" />
            </span>
            <span className="font-[family-name:var(--font-display)] text-sm font-bold tracking-[0.08em] text-warm md:text-base">
              NEWSPORTVISION
            </span>
          </a>
          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 text-xs font-medium uppercase tracking-[0.18em] text-mist/75 lg:flex"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition hover:text-signal"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="btn-futur inline-flex items-center px-4 py-2 text-xs font-bold uppercase tracking-[0.16em]"
          >
            Contact
          </a>
        </div>
      </div>
    </header>
  );
}
