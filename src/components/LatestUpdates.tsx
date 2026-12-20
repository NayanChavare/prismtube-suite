import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AppId, LATEST_UPDATES } from '../data/apps';

type Filter = 'all' | AppId;

export function LatestUpdates() {
  const [filter, setFilter] = useState<Filter>('all');

  const visible =
    filter === 'all' ? LATEST_UPDATES : LATEST_UPDATES.filter((item) => item.app === filter);

  return (
    <section id="updates" className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
            Recent Commits on Main
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            What&apos;s new <span className="text-white/55">in the latest builds.</span>
          </h2>
          <p className="mt-2 text-sm text-white/55">
            Synced directly from recent commits across PrismTube and PrismTube-Music. Latest
            published APKs below; <span className="font-mono text-white/80">v4.0.0</span> is
            currently bumped on PT Music&apos;s <span className="font-mono text-white/80">main</span>{' '}
            branch.
          </p>
        </div>

        <div className="liquid-glass inline-flex self-start rounded-full p-1 sm:self-auto">
          {(
            [
              ['all', 'All'],
              ['prismtube', 'PrismTube'],
              ['music', 'PT Music'],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setFilter(value)}
              className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-all ${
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

      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => (
          <a
            key={item.commit}
            href={item.commitUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass group flex min-w-0 flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:-translate-y-0.5 hover:ring-1 hover:ring-[#d8c7b0]/25"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="liquid-glass-pill rounded-full px-2.5 py-1 text-[11px] font-semibold text-[#e6d8c4]">
                  {item.badge}
                </span>
                <span className="text-[11px] font-medium text-white/45">
                  {item.app === 'music' ? 'PT Music' : 'PrismTube'}
                </span>
              </div>

              <h3 className="mt-4 text-base font-bold tracking-tight text-white group-hover:text-[#f5f5f7]">
                {item.title}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-white/60">{item.summary}</p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 text-[11px] text-white/50">
              <span>{item.date}</span>
              <span className="inline-flex items-center gap-1 font-mono text-white/70 group-hover:text-[#d8c7b0]">
                {item.commit}
                <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
