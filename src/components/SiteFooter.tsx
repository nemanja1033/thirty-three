import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="border-t border-signal/15 bg-pine">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex items-center gap-3">
          <Image
            src="/nsv-mark.png"
            alt=""
            width={36}
            height={36}
            className="h-8 w-8 object-contain"
          />
          <div>
            <p className="font-[family-name:var(--font-display)] text-sm font-bold tracking-[0.12em] text-warm">
              NEWSPORTVISION
            </p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-fog">
              NSV · Moving forward
            </p>
          </div>
        </div>
        <p className="text-sm text-fog">
          © {new Date().getFullYear()} NewSportVision · Milan · Europe
        </p>
        <a
          href="mailto:office@newsportvision.com"
          className="text-sm text-mist transition hover:text-signal"
        >
          office@newsportvision.com
        </a>
      </div>
    </footer>
  );
}
