export function Offer() {
  return (
    <section id="offer" className="bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-signal">
            Products · Services
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-warm md:text-6xl">
            Tools and approaches for modern sport
          </h2>
        </div>

        <div className="mt-14 grid gap-0 md:grid-cols-2">
          <article className="relative overflow-hidden border-t border-line md:border-r md:pr-10">
            <div className="absolute inset-0 -z-10 opacity-25">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/offer.jpg"
                alt=""
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-ink/80" />
            </div>
            <div className="py-10 md:py-12">
              <h3 className="font-[family-name:var(--font-display)] text-3xl font-bold text-warm md:text-4xl">
                Products
              </h3>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-signal">
                Those little things that make everyday life better
              </p>
              <p className="mt-5 max-w-md text-base leading-relaxed text-fog">
                All products are the result of our direct experience. Sport has
                great potentials — you need the right tools to express them all.
              </p>
            </div>
          </article>

          <article className="border-t border-line md:pl-10">
            <div className="py-10 md:py-12">
              <h3 className="font-[family-name:var(--font-display)] text-3xl font-bold text-warm md:text-4xl">
                Services
              </h3>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-signal">
                Right solutions for the right approach to sport
              </p>
              <p className="mt-5 max-w-md text-base leading-relaxed text-fog">
                Services that NSV provides are customized. Professionalism and
                flexibility is what you need — that&apos;s what we have.
              </p>
              <ul className="mt-8 space-y-3 text-sm text-mist/90">
                <li className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-signal" />
                  Strategy and refined management for sport organizations
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-signal" />
                  Stakeholder mapping and articulation of interests
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-signal" />
                  Events, communication, and culture–sport–art programs
                </li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
