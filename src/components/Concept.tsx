export function Concept() {
  const axes = [
    {
      title: "Culture",
      copy: "Sport as a social language — shared rituals, identity, and belonging across borders.",
      code: "AX-01",
    },
    {
      title: "Sport",
      copy: "New stakeholders, new investments, and new styles that unlock sport’s full potential.",
      code: "AX-02",
    },
    {
      title: "Art",
      copy: "Creative form and refined communication that make evolution visible and desirable.",
      code: "AX-03",
    },
  ];

  return (
    <section id="concept" className="relative overflow-hidden bg-ink py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 aurora opacity-70" />
      <div className="pointer-events-none absolute inset-0 hud-grid opacity-30" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-signal">
              System // A NewSportVision concept
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-[0.04em] text-warm md:text-5xl lg:text-6xl">
              NSV ·{" "}
              <span className="text-signal text-glow">Moving forward</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-fog md:text-lg">
              Media, enterprises, companies, and institutions are not asked to
              make a revolution — an evolution is needed. NewSportVision brings
              free evolution.
            </p>
          </div>
          <p className="max-w-xs border-l border-signal/30 pl-4 text-sm leading-relaxed text-fog">
            We see the new direction: articulate interests in sport, detect new
            stakeholders, and replace exhausted techniques with living ones.
          </p>
        </div>

        <div className="relative mt-14">
          <div className="animate-draw absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-signal via-signal-deep to-hot md:block" />
          <div className="grid gap-5 md:grid-cols-3 md:gap-6">
            {axes.map((item) => (
              <div key={item.title} className="glass relative p-6 pt-8">
                <div className="absolute left-6 top-0 h-4 w-4 -translate-y-1/2 rounded-full border border-signal bg-ink shadow-[0_0_16px_var(--glow)]" />
                <p className="font-[family-name:var(--font-display)] text-[10px] font-semibold tracking-[0.24em] text-signal">
                  {item.code}
                </p>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold tracking-wide text-warm md:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-fog md:text-base">
                  {item.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
