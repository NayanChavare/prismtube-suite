import { BENTO_FEATURES } from '../data/apps';

export function FeatureBento() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
      <div className="mb-12 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
          Architecture &amp; Craft
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Engineered cleanly under the glass.
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {BENTO_FEATURES.map((feat) => (
          <div
            key={feat.title}
            className="liquid-glass group flex flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:-translate-y-0.5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="liquid-glass-pill rounded-full px-3 py-1 text-[11px] font-semibold text-white/90">
                  {feat.badge}
                </span>
                <span className="text-[11px] font-medium text-white/45">
                  {feat.app === 'both'
                    ? 'Both Apps'
                    : feat.app === 'music'
                      ? 'PT Music'
                      : 'PrismTube'}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold tracking-tight text-white">{feat.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-white/60">{feat.subtitle}</p>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
              {feat.metrics.map((m) => (
                <span
                  key={m}
                  className="rounded-full bg-white/[0.05] px-2.5 py-0.5 text-[11px] font-medium text-white/75 ring-1 ring-white/10"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
