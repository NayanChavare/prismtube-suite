import { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { AppId, SCREENSHOTS, ScreenshotItem } from '../data/apps';

type Filter = 'all' | AppId;

export function ScreenshotGallery() {
  const [filter, setFilter] = useState<Filter>('all');
  const [selected, setSelected] = useState<ScreenshotItem | null>(null);

  const visible =
    filter === 'all' ? SCREENSHOTS : SCREENSHOTS.filter((item) => item.app === filter);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  return (
    <section id="gallery" className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
            Captured on Hardware
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Every surface, <span className="text-white/55">frosted to perfection.</span>
          </h2>
        </div>

        <div className="liquid-glass inline-flex self-start rounded-full p-1 sm:self-auto">
          {(
            [
              ['all', 'All Screens'],
              ['music', 'PT Music'],
              ['prismtube', 'PrismTube'],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setFilter(value)}
              className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-all ${
                filter === value
                  ? 'bg-white text-black shadow-sm'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((shot) => (
          <button
            key={shot.id}
            type="button"
            onClick={() => setSelected(shot)}
            className="liquid-glass group relative flex flex-col overflow-hidden rounded-3xl p-4 text-left transition-all duration-300 hover:-translate-y-1.5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: shot.glow }}
            />

            <div className="device-frame relative w-full overflow-hidden rounded-[26px] p-1.5">
              <div className="relative overflow-hidden rounded-[20px] bg-black">
                <img
                  src={shot.src}
                  alt={shot.title}
                  loading="lazy"
                  className="aspect-[10/16] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <span className="liquid-glass-pill absolute right-3 top-3 inline-flex size-8 items-center justify-center rounded-full text-white/85 opacity-0 transition-opacity group-hover:opacity-100">
                  <Expand className="size-3.5" />
                </span>
                <span className="liquid-glass-pill absolute bottom-3 left-3 rounded-full px-2.5 py-1 text-[11px] font-semibold text-white/95">
                  {shot.tag}
                </span>
              </div>
            </div>

            <div className="relative mt-4 px-1">
              <h3 className="text-base font-semibold tracking-tight text-white">{shot.title}</h3>
              <p className="mt-1 text-[13px] leading-relaxed text-white/60">{shot.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-2xl"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="liquid-glass relative flex max-h-[92vh] max-w-lg flex-col overflow-hidden rounded-3xl p-4"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close preview"
              className="liquid-glass-pill absolute right-5 top-5 z-10 inline-flex size-9 items-center justify-center rounded-full text-white"
            >
              <X className="size-4" />
            </button>
            <div className="overflow-hidden rounded-2xl bg-black ring-1 ring-white/15">
              <img
                src={selected.src}
                alt={selected.title}
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
            <div className="mt-3 px-1">
              <div className="text-sm font-semibold text-white">{selected.title}</div>
              <div className="mt-0.5 text-xs text-white/60">{selected.caption}</div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
