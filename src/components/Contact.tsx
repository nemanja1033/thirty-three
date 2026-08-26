export function Contact() {
  return (
    <section id="contact" className="relative bg-ink py-24 md:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-line" />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 md:grid-cols-[1fr_0.9fr] md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-signal">
              Got an idea?
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-warm md:text-6xl">
              Contact us if you have something to say
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-fog md:text-lg">
              Don&apos;t be afraid — a good communication is the best start to
              success.
            </p>
          </div>

          <div className="border border-line bg-pine/60 p-6 md:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-fog">
              For questions
            </p>
            <a
              href="mailto:office@newsportvision.com"
              className="mt-3 block font-[family-name:var(--font-display)] text-2xl font-bold text-signal transition hover:text-warm md:text-3xl"
            >
              office@newsportvision.com
            </a>
            <p className="mt-6 text-sm leading-relaxed text-fog">
              Write about partnerships, events, products, services, or a new
              direction you want to explore with NSV.
            </p>
            <a
              href="mailto:office@newsportvision.com?subject=NewSportVision%20inquiry"
              className="mt-8 inline-flex items-center bg-signal px-5 py-3 text-sm font-bold uppercase tracking-[0.14em] text-ink transition hover:bg-warm"
            >
              Start a conversation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
