export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-pine">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_left,rgba(0,144,255,0.14),transparent_50%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-24 md:grid-cols-2 md:items-center md:gap-16 md:px-8 md:py-32">
        <div className="relative aspect-[4/5] overflow-hidden border border-signal/25 md:aspect-[5/6]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/axis.jpg"
            alt="Athletes in collective motion"
            className="h-full w-full object-cover saturate-75"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgba(2,4,10,0.85)),linear-gradient(90deg,rgba(0,232,255,0.12),transparent_40%)]" />
          <div className="absolute left-0 top-0 h-full w-[3px] bg-signal/80" />
          <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7">
            <p className="text-[10px] uppercase tracking-[0.24em] text-signal">
              Timeline
            </p>
            <p className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tracking-wide text-warm">
              Milan 2014 → Europe today
            </p>
          </div>
        </div>

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-signal">
            Origin // About us
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-[0.04em] text-warm md:text-5xl">
            Sport&apos;s next operating{" "}
            <span className="text-signal text-glow">layer</span>
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-fog md:text-lg">
            <p>
              NewSportVision is an international concept born in Milan in 2014.
              It operates across northern European countries, Switzerland,
              Serbia, and Italy.
            </p>
            <p>
              The mission is to create an axis: culture — sport — art. Business
              is not an enemy of sport, but only if it is articulated. NSV
              articulates interests in sport.
            </p>
            <p>
              There are many more targets to achieve and stakeholders to detect.
              Old techniques of dealing with sport are coming to an end. New
              ways and styles are needed to use all the potential that sport, as
              a social movement, has.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
