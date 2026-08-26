export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-pine">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-24 md:grid-cols-2 md:items-center md:gap-16 md:px-8 md:py-32">
        <div className="relative aspect-[4/5] overflow-hidden md:aspect-[5/6]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/axis.jpg"
            alt="Athletes in collective motion"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7">
            <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-warm">
              Milan 2014 → Europe today
            </p>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-signal">
            About us
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-warm md:text-5xl">
            An international concept for sport&apos;s next chapter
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
