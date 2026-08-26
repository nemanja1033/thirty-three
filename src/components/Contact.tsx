export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-ink py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 aurora opacity-60" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal/50 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 md:grid-cols-[1fr_0.95fr] md:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-signal">
              Connect // Got an idea?
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-[0.04em] text-warm md:text-5xl lg:text-6xl">
              Open a channel.{" "}
              <span className="text-signal text-glow">Say something.</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-fog md:text-lg">
              Don&apos;t be afraid — a good communication is the best start to
              success.
            </p>
          </div>

          <div className="glass p-6 md:p-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-fog">
              Direct line
            </p>
            <a
              href="mailto:office@newsportvision.com"
              className="mt-3 block break-all font-[family-name:var(--font-display)] text-xl font-bold tracking-wide text-signal text-glow transition hover:text-warm md:text-2xl"
            >
              office@newsportvision.com
            </a>
            <p className="mt-6 text-sm leading-relaxed text-fog">
              Write about partnerships, events, products, services, or a new
              direction you want to explore with NSV.
            </p>
            <a
              href="mailto:office@newsportvision.com?subject=NewSportVision%20inquiry"
              className="btn-futur mt-8 inline-flex items-center px-5 py-3 text-xs font-bold uppercase tracking-[0.16em]"
            >
              Start a conversation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
