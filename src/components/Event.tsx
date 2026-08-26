export function Event() {
  return (
    <section id="event" className="relative overflow-hidden bg-pine">
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/event.jpg"
          alt="Athletes competing on the field"
          className="h-full w-full object-cover opacity-30 saturate-50"
        />
        <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(2,4,10,0.96)_12%,rgba(7,13,28,0.82)_55%,rgba(2,4,10,0.55)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_right,rgba(0,232,255,0.18),transparent_50%)]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-24 md:grid-cols-[1.15fr_0.85fr] md:items-end md:gap-16 md:px-8 md:py-32">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-signal">
            Signal // Coming next
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[0.95] tracking-[0.04em] text-warm md:text-6xl lg:text-7xl">
            FUTURE
            <br />
            <span className="text-signal text-glow">SPORT</span>
            <br />
            FUTURE <span className="text-hot">2026</span>
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-mist/85 md:text-lg">
            It&apos;s time to talk about new chances of making sport the way to
            improve the future. Who are the new stakeholders? Which investments
            should be done? Is there an evolution? There should be.
          </p>
        </div>

        <div className="glass p-6 md:p-8">
          <dl className="space-y-6">
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-signal">
                Date
              </dt>
              <dd className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold tracking-wide text-warm md:text-3xl">
                3 October 2026
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-signal">
                Place
              </dt>
              <dd className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold tracking-wide text-warm md:text-3xl">
                Belgrade, Serbia
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-signal">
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
            className="btn-futur mt-8 inline-flex items-center px-5 py-3 text-xs font-bold uppercase tracking-[0.16em]"
          >
            Ask about participation
          </a>
        </div>
      </div>
    </section>
  );
}
