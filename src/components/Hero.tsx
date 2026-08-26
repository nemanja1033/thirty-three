export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden"
    >
      <div className="absolute inset-0 -z-30 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero.jpg"
          alt="Athlete in motion on an urban path"
          className="animate-drift h-full w-full object-cover object-[center_30%] saturate-75"
        />
      </div>
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,rgba(2,4,10,0.55)_0%,rgba(2,4,10,0.35)_35%,rgba(2,4,10,0.78)_70%,rgba(2,4,10,0.98)_100%)]" />
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_top_right,rgba(0,232,255,0.22),transparent_45%),radial-gradient(ellipse_at_bottom_left,rgba(0,144,255,0.18),transparent_40%)]" />
      <div className="absolute inset-0 -z-10 hud-grid opacity-60" />
      <div className="absolute inset-0 -z-10 scanlines opacity-20" />
      <div className="absolute left-0 top-0 -z-10 h-full w-[3px] bg-signal animate-pulse-line" />
      <div className="absolute right-6 top-1/3 -z-10 hidden h-40 w-40 rounded-full border border-signal/25 animate-orbit md:block" />
      <div className="absolute right-16 top-[38%] -z-10 hidden h-20 w-20 rounded-full border border-hot/30 animate-orbit md:block" style={{ animationDuration: "14s" }} />

      <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-36 md:px-8 md:pb-24 md:pt-40">
        <p className="animate-rise mb-4 inline-flex items-center gap-2 border border-signal/30 bg-ink/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-signal backdrop-blur-sm">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal shadow-[0_0_10px_var(--signal)]" />
          NSV // Future sport interface
        </p>
        <p className="animate-rise-delay-1 font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[0.92] tracking-[0.02em] brand-gradient sm:text-5xl md:text-7xl lg:text-8xl">
          NewSportVision
        </p>
        <h1 className="animate-rise-delay-2 mt-5 max-w-3xl font-[family-name:var(--font-display)] text-xl font-semibold leading-[1.15] tracking-wide text-mist sm:text-2xl md:text-4xl">
          Quick steps into the{" "}
          <span className="text-signal text-glow">sports future</span>
        </h1>
        <p className="animate-rise-delay-3 mt-5 max-w-xl text-base leading-relaxed text-fog md:text-lg">
          An international concept born in Milan — linking culture, sport, and
          art into one evolving axis.
        </p>
        <div className="animate-rise-delay-3 mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#concept"
            className="btn-futur inline-flex items-center px-6 py-3 text-xs font-bold uppercase tracking-[0.18em]"
          >
            Enter the concept
          </a>
          <a
            href="#event"
            className="btn-ghost inline-flex items-center px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em]"
          >
            Next event // 2026
          </a>
        </div>
      </div>
    </section>
  );
}
