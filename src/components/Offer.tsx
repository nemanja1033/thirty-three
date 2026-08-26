export function Offer() {
  return (
    <section id="offer" className="relative overflow-hidden bg-ink py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 aurora opacity-50" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-signal">
            Modules // Products · Services
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-[0.04em] text-warm md:text-5xl lg:text-6xl">
            Tools for the next{" "}
            <span className="text-signal text-glow">sport system</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          <article className="glass relative overflow-hidden p-8">
            <div className="absolute inset-0 -z-10 opacity-20">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/offer.jpg"
                alt=""
                className="h-full w-full object-cover saturate-50"
              />
              <div className="absolute inset-0 bg-ink/85" />
            </div>
            <p className="font-[family-name:var(--font-display)] text-[10px] tracking-[0.24em] text-hot">
              MOD-A
            </p>
            <h3 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-wide text-warm">
              Products
            </h3>
            <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-signal">
              Those little things that make everyday life better
            </p>
            <p className="mt-5 max-w-md text-base leading-relaxed text-fog">
              All products are the result of our direct experience. Sport has
              great potentials — you need the right tools to express them all.
            </p>
          </article>

          <article className="glass p-8">
            <p className="font-[family-name:var(--font-display)] text-[10px] tracking-[0.24em] text-hot">
              MOD-B
            </p>
            <h3 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-wide text-warm">
              Services
            </h3>
            <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-signal">
              Right solutions for the right approach to sport
            </p>
            <p className="mt-5 max-w-md text-base leading-relaxed text-fog">
              Services that NSV provides are customized. Professionalism and
              flexibility is what you need — that&apos;s what we have.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-mist/90">
              {[
                "Strategy and refined management for sport organizations",
                "Stakeholder mapping and articulation of interests",
                "Events, communication, and culture–sport–art programs",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 bg-signal shadow-[0_0_10px_var(--glow)]" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
