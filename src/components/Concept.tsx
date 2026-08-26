export function Concept() {
  const axes = [
    {
      title: "Culture",
      copy: "Sport as a social language — shared rituals, identity, and belonging across borders.",
    },
    {
      title: "Sport",
      copy: "New stakeholders, new investments, and new styles that unlock sport’s full potential.",
    },
    {
      title: "Art",
      copy: "Creative form and refined communication that make evolution visible and desirable.",
    },
  ];

  return (
    <section id="concept" className="relative bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-signal">
              A NewSportVision concept
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-warm md:text-6xl">
              NSV · Moving forward
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-fog md:text-lg">
              Media, enterprises, companies, and institutions are not asked to
              make a revolution — an evolution is needed. NewSportVision brings
              free evolution.
            </p>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-fog">
            We see the new direction: articulate interests in sport, detect new
            stakeholders, and replace exhausted techniques with living ones.
          </p>
        </div>

        <div className="relative mt-14">
          <div className="animate-draw absolute left-0 right-0 top-7 hidden h-px bg-signal/50 md:block" />
          <div className="grid gap-10 md:grid-cols-3 md:gap-8">
            {axes.map((item, index) => (
              <div key={item.title} className="relative pt-2">
                <div className="mb-5 hidden h-3.5 w-3.5 rounded-full bg-signal md:block" />
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-fog">
                  0{index + 1}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-warm">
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
