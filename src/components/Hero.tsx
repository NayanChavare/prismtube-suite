import { useState } from 'react';
import { ArrowDownToLine, Star, Play, Music2 } from 'lucide-react';
import { APPS, AppId, AppReleaseInfo } from '../data/apps';

interface HeroProps {
  releases: Record<AppId, AppReleaseInfo>;
}

export function Hero({ releases }: HeroProps) {
  const [activeApp, setActiveApp] = useState<AppId>('music');
  const [showLyrics, setShowLyrics] = useState(true);

  const selected = APPS[activeApp];
  const ptRelease = releases.prismtube;
  const ptmRelease = releases.music;

  const ptRecommended = ptRelease.assets[0];
  const ptmRecommended = ptmRelease.assets[0];

  const primaryScreen =
    activeApp === 'music'
      ? showLyrics
        ? './images/ptm-lyrics.webp'
        : './images/ptm-now-playing.webp'
      : './images/pt-watch.webp';

  const secondaryScreen =
    activeApp === 'music' ? './images/pt-watch.webp' : './images/ptm-home.webp';

  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      {/* Dynamic ambient backdrop glow matching active app */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[620px] w-[960px] -translate-x-1/2 rounded-full blur-[130px] transition-colors duration-700"
        style={{
          background:
            activeApp === 'music'
              ? 'radial-gradient(circle at 45% 40%, rgba(168,85,247,0.28), rgba(250,45,72,0.20) 45%, rgba(56,189,248,0.12) 75%, transparent 100%)'
              : 'radial-gradient(circle at 45% 40%, rgba(250,45,72,0.30), rgba(236,72,153,0.16) 50%, transparent 100%)',
        }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        {/* Left copy */}
        <div className="text-center lg:text-left">
          <div className="liquid-glass-pill mb-6 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[12px] font-medium text-white/80">
            <span className="inline-block size-2 rounded-full bg-rose-500 shadow-[0_0_10px_#FA2D48]" />
            Open-Source Android Clients · GPLv3 · Ad-Free
          </div>

          <h1 className="text-4xl font-extrabold tracking-[-0.035em] text-white sm:text-6xl lg:text-[64px] lg:leading-[1.04]">
            Instant Stream.
            <br />
            <span
              className={`bg-gradient-to-r ${selected.accentGradient} bg-clip-text text-transparent transition-all duration-500`}
            >
              No Compromise.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg lg:mx-0">
            Two open-source YouTube &amp; YouTube Music clients built around a translucent{' '}
            <span className="text-white/90">Liquid Glass</span> UI. Powered by Morphe stream
            spoofing, word-synced lyrics, Picture-in-Picture, and bit-perfect USB DAC audio.
          </p>

          {/* Interactive App Switcher Pill */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
            <div className="liquid-glass inline-flex rounded-full p-1">
              <button
                type="button"
                onClick={() => setActiveApp('music')}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold transition-all ${
                  activeApp === 'music'
                    ? 'bg-white text-black shadow-sm'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <Music2 className="size-3.5" />
                PT Music
              </button>
              <button
                type="button"
                onClick={() => setActiveApp('prismtube')}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold transition-all ${
                  activeApp === 'prismtube'
                    ? 'bg-white text-black shadow-sm'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <Play className="size-3.5" />
                PrismTube
              </button>
            </div>

            {activeApp === 'music' && (
              <button
                type="button"
                onClick={() => setShowLyrics((v) => !v)}
                className="liquid-glass-pill rounded-full px-3.5 py-2 text-[12px] font-medium text-white/80 transition"
              >
                Preview: {showLyrics ? 'Synced Lyrics' : 'Now Playing'}
              </button>
            )}
          </div>

          {/* Primary Download & GitHub CTAs */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <a
              href={ptmRecommended?.url ?? ptmRelease.releaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-5 text-[14px] font-semibold text-black transition-all hover:bg-white/90 hover:shadow-[0_0_28px_rgba(255,255,255,0.3)]"
            >
              <img
                src="./images/ptmusic-logo.png"
                alt=""
                className="size-5 rounded-md"
              />
              <span>PT Music {ptmRelease.tagName}</span>
              <ArrowDownToLine className="size-4 transition-transform group-hover:translate-y-0.5" />
            </a>

            <a
              href={ptRecommended?.url ?? ptRelease.releaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-white/10 px-5 text-[14px] font-semibold text-white ring-1 ring-white/20 backdrop-blur-xl transition-all hover:bg-white/16 hover:ring-white/35"
            >
              <img
                src="./images/prismtube-logo.png"
                alt=""
                className="size-5 rounded-md"
              />
              <span>PrismTube {ptRelease.tagName}</span>
              <ArrowDownToLine className="size-4 transition-transform group-hover:translate-y-0.5" />
            </a>

            <a
              href={selected.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-glass-pill group inline-flex h-12 items-center gap-2 rounded-full px-4 text-[14px] font-semibold text-white transition"
            >
              <Star className="size-4 transition-transform duration-300 group-hover:rotate-[72deg] group-hover:fill-white" />
              <span>Star {selected.shortName}</span>
            </a>
          </div>

          <p className="mt-4 text-[13px] text-white/50">
            Available for <span className="text-white/80">Android (arm64-v8a &amp; Universal APK)</span> ·
            No ads, no tracking, open-source{' '}
            <a
              href="#download"
              className="text-white/80 underline-offset-4 hover:text-white hover:underline"
            >
              see all APKs
            </a>
          </p>
        </div>

        {/* Right Dual Device Preview */}
        <div className="relative mx-auto flex h-[480px] w-full max-w-[440px] items-center justify-center sm:h-[560px]">
          {/* Secondary tilted device behind */}
          <div className="device-frame absolute right-2 top-8 w-[220px] rotate-[5deg] rounded-[34px] p-2 opacity-85 transition-all duration-500 sm:right-0 sm:w-[252px] sm:rounded-[38px]">
            <div className="overflow-hidden rounded-[26px] bg-black sm:rounded-[30px]">
              <img
                src={secondaryScreen}
                alt={
                  activeApp === 'music'
                    ? 'PrismTube video player interface'
                    : 'PrismTube Music home screen'
                }
                className="aspect-[10/16] w-full object-cover object-top"
              />
            </div>
          </div>

          {/* Primary floating device in front */}
          <div className="device-frame animate-float-slow relative z-10 -ml-14 w-[250px] rounded-[38px] p-2.5 sm:-ml-20 sm:w-[292px] sm:rounded-[42px]">
            <div className="overflow-hidden rounded-[29px] bg-black sm:rounded-[33px]">
              <img
                src={primaryScreen}
                alt={`${selected.name} live device screenshot`}
                className="aspect-[10/16] w-full object-cover object-top transition-opacity duration-300"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
