import { Check, ExternalLink, ArrowDownToLine } from 'lucide-react';
import { GitHubIcon } from './GitHubIcon';
import { APPS, AppId, AppReleaseInfo, formatBytes } from '../data/apps';

interface AppSuiteCardsProps {
  releases: Record<AppId, AppReleaseInfo>;
}

export function AppSuiteCards({ releases }: AppSuiteCardsProps) {
  const ordered: AppId[] = ['prismtube', 'music'];

  return (
    <section id="apps" className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
      <div className="mb-12 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
          The PrismTube Suite
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Two purpose-built clients.
          <span className="text-white/55"> One frosted-glass language.</span>
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {ordered.map((id) => {
          const app = APPS[id];
          const rel = releases[id];
          const primaryApk = rel.assets[0];

          return (
            <article
              key={id}
              className="liquid-glass group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-8"
            >
              {/* Subtle top-right metallic ambient glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-75"
                style={{ background: app.glowColor }}
              />

              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={app.logoSrc}
                      alt={`${app.name} icon`}
                      className="size-16 rounded-[18px] shadow-lg ring-1 ring-white/15 sm:size-18"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                          {app.name}
                        </h3>
                        <span className="shrink-0 whitespace-nowrap rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-white/80 ring-1 ring-white/10">
                          {rel.tagName}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-mono text-white/50">{app.packageName}</p>
                      <p className="mt-0.5 text-sm font-medium text-white/75">{app.tagline}</p>
                    </div>
                  </div>
                </div>

                <p className="mt-5 text-[15px] leading-relaxed text-white/65">
                  {app.description}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {app.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-white/80">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#d8c7b0]/12 text-[#e6d8c4] ring-1 ring-[#d8c7b0]/20">
                        <Check className="size-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative mt-8 flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={primaryApk?.url ?? rel.releaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-[13px] font-semibold text-black transition hover:bg-white/90"
                >
                  <ArrowDownToLine className="size-4" />
                  <span>
                    Download {primaryApk?.arch}
                    {primaryApk?.sizeBytes ? ` (${formatBytes(primaryApk.sizeBytes)})` : ''}
                  </span>
                </a>

                <a
                  href={app.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-pill inline-flex h-11 items-center gap-2 rounded-full px-4 text-[13px] font-medium text-white/90 transition"
                >
                  <GitHubIcon className="size-4" />
                  <span>Repository</span>
                  <ExternalLink className="size-3 text-white/50" />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
