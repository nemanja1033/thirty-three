import Image from "next/image";

const links = [
  { href: "#concept", label: "Concept" },
  { href: "#event", label: "Event" },
  { href: "#offer", label: "Products · Services" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-30">
      <div className="pointer-events-auto border-b border-white/5 bg-[linear-gradient(180deg,rgba(5,13,11,0.72),rgba(5,13,11,0.28)_70%,transparent)] backdrop-blur-[2px]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-5 md:px-8 md:py-7">
          <a href="#top" className="group flex items-center gap-3">
            <Image
              src="/nsv-mark.png"
              alt=""
              width={40}
              height={40}
              className="h-9 w-9 object-contain opacity-95 transition group-hover:opacity-100"
            />
            <span className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-warm md:text-xl">
              NewSportVision
            </span>
          </a>
          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 text-sm font-medium text-warm/85 lg:flex"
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
            className="inline-flex items-center border border-signal/40 bg-signal px-4 py-2 text-sm font-semibold text-ink transition hover:bg-warm"
          >
            Contact
          </a>
        </div>
      </div>
    </header>
  );
}
