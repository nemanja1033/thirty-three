export function Event() {
  return (
    <section id="event" className="relative overflow-hidden bg-pine">
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/event.jpg"
          alt="Athletes competing on the field"
          className="h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(5,13,11,0.95)_18%,rgba(12,26,21,0.78)_58%,rgba(5,13,11,0.55)_100%)]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-24 md:grid-cols-[1.1fr_0.9fr] md:items-end md:gap-16 md:px-8 md:py-32">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-signal">
            Coming next · About the next event
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[0.95] tracking-tight text-warm md:text-6xl lg:text-7xl">
            FUTURE
            <br />
            SPORT
            <br />
            FUTURE 2026
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-mist/85 md:text-lg">
            It&apos;s time to talk about new chances of making sport the way to
            improve the future. Who are the new stakeholders? Which investments
            should be done? Is there an evolution? There should be.
          </p>
        </div>

        <div className="border-l border-signal/40 pl-6 md:pl-10">
          <dl className="space-y-6">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-fog">
                Date
              </dt>
              <dd className="mt-1 font-[family-name:var(--font-display)] text-3xl font-bold text-warm">
                3 October 2026
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-fog">
                Place
              </dt>
              <dd className="mt-1 font-[family-name:var(--font-display)] text-3xl font-bold text-warm">
                Belgrade, Serbia
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-fog">
                Focus
              </dt>
              <dd className="mt-2 max-w-sm text-sm leading-relaxed text-fog">
                New trends in sport — a NewSportVision concept gathering people
                who want to move the field forward.
              </dd>
            </div>
          </dl>
          <a
            href="#contact"
            className="mt-10 inline-flex items-center bg-signal px-5 py-3 text-sm font-bold uppercase tracking-[0.14em] text-ink transition hover:bg-warm"
          >
            Ask about participation
          </a>
        </div>
      </div>
    </section>
  );
}
