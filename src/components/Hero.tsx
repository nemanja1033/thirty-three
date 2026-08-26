export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden"
    >
      <div className="absolute inset-0 -z-20 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero.jpg"
          alt="Athlete in motion on an urban path"
          className="animate-drift h-full w-full object-cover object-[center_30%]"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(5,13,11,0.35)_0%,rgba(5,13,11,0.25)_38%,rgba(5,13,11,0.88)_78%,rgba(5,13,11,1)_100%)]" />
      <div className="absolute inset-0 -z-10 track-grid opacity-40" />
      <div className="absolute left-0 top-0 -z-10 h-full w-1.5 bg-signal animate-pulse-line" />

      <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-36 md:px-8 md:pb-24 md:pt-40">
        <p className="animate-rise font-[family-name:var(--font-display)] text-4xl font-extrabold leading-none tracking-tight text-warm sm:text-5xl md:text-7xl lg:text-8xl">
          NewSportVision
        </p>
        <h1 className="animate-rise-delay-1 mt-5 max-w-3xl font-[family-name:var(--font-display)] text-2xl font-bold leading-[1.05] tracking-tight text-mist sm:text-3xl md:text-5xl">
          Quick steps into the sports future
        </h1>
        <p className="animate-rise-delay-2 mt-5 max-w-xl text-base leading-relaxed text-mist/80 md:text-lg">
          An international concept born in Milan — linking culture, sport, and
          art into one evolving axis.
        </p>
        <div className="animate-rise-delay-3 mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#concept"
            className="inline-flex items-center bg-signal px-6 py-3 text-sm font-bold uppercase tracking-[0.14em] text-ink transition hover:bg-warm"
          >
            Discover the concept
          </a>
          <a
            href="#event"
            className="inline-flex items-center border border-mist/30 px-6 py-3 text-sm font-semibold text-mist transition hover:border-signal hover:text-signal"
          >
            Next event
          </a>
        </div>
      </div>
    </section>
  );
}
