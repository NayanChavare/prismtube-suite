import { ArrowDownToLine, ExternalLink, ShieldCheck } from 'lucide-react';
import { APPS, AppId, AppReleaseInfo, formatBytes } from '../data/apps';

interface DownloadSectionProps {
  releases: Record<AppId, AppReleaseInfo>;
}

export function DownloadSection({ releases }: DownloadSectionProps) {
  const ordered: AppId[] = ['prismtube', 'music'];

  return (
    <section id="download" className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
      <div className="liquid-glass relative overflow-hidden rounded-[32px] p-6 sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/2 h-72 w-[720px] -translate-x-1/2 rounded-full blur-[120px]"
          style={{
            background:
              'radial-gradient(circle, rgba(216,199,176,0.16) 0%, rgba(212,212,216,0.08) 50%, transparent 100%)',
          }}
        />

        <div className="relative flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
              Direct GitHub Releases
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Get the latest APKs.
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/60 sm:text-base">
              Signed builds served directly from GitHub Releases. Choose{' '}
              <span className="font-mono text-white/85">arm64-v8a</span> for modern Android phones
              or <span className="font-mono text-white/85">Universal</span> for any device.
            </p>
          </div>
          <div className="liquid-glass-pill inline-flex items-center gap-2 self-start rounded-full px-3.5 py-2 text-xs font-medium text-white/75 md:self-auto">
            <ShieldCheck className="size-4 text-emerald-400" />
            GPLv3 · No Telemetry
          </div>
        </div>

        <div className="relative mt-8 grid gap-6 lg:grid-cols-2">
          {ordered.map((id) => {
            const app = APPS[id];
            const rel = releases[id];

            return (
              <div
                key={id}
                className="rounded-2xl bg-black/50 p-5 ring-1 ring-white/10 sm:p-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <img
                      src={app.logoSrc}
                      alt={`${app.name} icon`}
                      className="size-12 rounded-2xl ring-1 ring-white/15"
                    />
                    <div>
                      <h3 className="text-lg font-bold text-white">{app.name}</h3>
                      <p className="text-xs text-white/50">
                        Latest release <span className="text-white/80">{rel.tagName}</span>
                      </p>
                    </div>
                  </div>
                  <a
                    href={rel.releaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-white/65 transition hover:text-white"
                  >
                    Release notes
                    <ExternalLink className="size-3" />
                  </a>
                </div>

                <div className="mt-5 space-y-2.5">
                  {rel.assets.map((asset) => (
                    <a
                      key={asset.name}
                      href={asset.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group flex items-center justify-between rounded-xl px-4 py-3 text-sm transition ${
                        asset.recommended
                          ? 'bg-white text-black hover:bg-white/90'
                          : 'bg-white/[0.06] text-white ring-1 ring-white/10 hover:bg-white/[0.11]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="font-semibold">{asset.arch}</span>
                        {asset.recommended && (
                          <span className="rounded-full bg-black/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-black/80">
                            Recommended
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 shrink-0 text-xs font-medium opacity-80">
                        <span>{formatBytes(asset.sizeBytes)}</span>
                        <ArrowDownToLine className="size-4 transition-transform group-hover:translate-y-0.5" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
