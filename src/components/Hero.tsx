import { useState } from 'react';
import { ArrowDownToLine, Star, Play, Music2, Sparkles } from 'lucide-react';
import { APPS, AppId, AppReleaseInfo } from '../data/apps';

interface HeroProps {
  releases: Record<AppId, AppReleaseInfo>;
}

export function Hero({ releases }: HeroProps) {
  const [activeApp, setActiveApp] = useState<AppId>('music');
  const [musicView, setMusicView] = useState<'lyrics' | 'nowplaying'>('lyrics');

  const selected = APPS[activeApp];
  const ptRelease = releases.prismtube;
  const ptmRelease = releases.music;

  const ptRecommended = ptRelease.assets[0];
  const ptmRecommended = ptmRelease.assets[0];

  const primaryScreen =
    activeApp === 'music'
      ? musicView === 'lyrics'
        ? './images/ptm-lyrics.webp'
        : './images/ptm-now-playing.webp'
      : './images/pt-watch.webp';

  const secondaryScreen =
    activeApp === 'music' ? './images/pt-watch.webp' : './images/ptm-home.webp';

  return (
    <section className="relative overflow-x-clip pt-24 pb-14 sm:pt-36 sm:pb-24">
      {/* Dynamic ambient backdrop glow — warm champagne & brushed titanium */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-[540px] w-[720px] -translate-x-1/2 rounded-full blur-[130px] transition-all duration-700 sm:h-[680px] sm:w-[1080px] sm:blur-[140px]"
        style={{
          background:
            activeApp === 'music'
              ? 'radial-gradient(circle at 42% 38%, rgba(216,199,176,0.22), rgba(161,161,170,0.10) 48%, rgba(52,211,153,0.06) 76%, transparent 100%)'
              : 'radial-gradient(circle at 42% 38%, rgba(228,228,231,0.18), rgba(148,163,184,0.10) 50%, rgba(216,199,176,0.06) 80%, transparent 100%)',
        }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-5 lg:grid-cols-[1.06fr_0.94fr] lg:gap-10">
        {/* Left copy */}
        <div className="min-w-0 text-center lg:text-left">
          <div className="liquid-glass-pill mb-5 inline-flex max-w-full items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-medium text-white/85 sm:mb-6 sm:px-3.5 sm:text-[12px]">
            <span className="inline-block size-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.75)]" />
            <span className="truncate">Open-Source Android Suite · GPLv3 · Ad-Free</span>
          </div>

          <h1 className="text-[34px] leading-[1.06] font-extrabold tracking-[-0.035em] text-white sm:text-6xl lg:text-[66px] lg:leading-[1.03]">
            Instant Stream.
            <br />
            <span
              className={`bg-gradient-to-r ${selected.accentGradient} bg-clip-text text-transparent transition-all duration-500`}
            >
              No Compromise.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg lg:mx-0">
            Two open-source YouTube &amp; YouTube Music clients crafted in{' '}
            <span className="font-medium text-white/95">Material 3 Expressive</span> &amp;
            artwork-matched <span className="font-medium text-white/95">Liquid Glass</span>. With
            Morphe <span className="font-mono text-[14px] text-white/85">TV_SABR</span> spoofing,
            fluid player morphs, backing-vocal lyrics, swipe-up fullscreen, and USB DAC audio.
          </p>

          {/* Interactive App Switcher Pill */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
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
                onClick={() =>
                  setMusicView((v) => (v === 'lyrics' ? 'nowplaying' : 'lyrics'))
                }
                className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-medium text-white/85 transition"
              >
                <Sparkles className="size-3 text-[#d8c7b0]" />
                {musicView === 'lyrics' ? 'Show Now Playing' : 'Show Synced Lyrics'}
              </button>
            )}
          </div>

          {/* Primary Download & GitHub CTAs */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <a
              href={ptmRecommended?.url ?? ptmRelease.releaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-5 text-[14px] font-semibold text-black transition-all hover:bg-white/95 hover:shadow-[0_0_32px_rgba(255,255,255,0.34)]"
            >
              <img src="./images/ptmusic-logo.png" alt="" className="size-5 rounded-md" />
              <span>PT Music {ptmRelease.tagName}</span>
              <ArrowDownToLine className="size-4 transition-transform group-hover:translate-y-0.5" />
            </a>

            <a
              href={ptRecommended?.url ?? ptRelease.releaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-white/10 px-5 text-[14px] font-semibold text-white ring-1 ring-white/20 backdrop-blur-xl transition-all hover:bg-white/18 hover:ring-white/35"
            >
              <img src="./images/prismtube-logo.png" alt="" className="size-5 rounded-md" />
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
            Android <span className="text-white/80">arm64-v8a &amp; Universal APKs</span> · Zero ads,
            zero tracking ·{' '}
            <a
              href="#download"
              className="text-white/80 underline-offset-4 hover:text-white hover:underline"
            >
              View all builds
            </a>
          </p>
        </div>

        {/* Right Dual Device Preview */}
        <div className="relative mx-auto flex h-[380px] w-full max-w-[330px] min-w-0 items-center justify-center sm:h-[580px] sm:max-w-[460px]">
          {/* Soft ambient halo behind phones */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-10 rounded-full blur-[70px] transition-colors duration-700 sm:inset-12 sm:blur-[80px]"
            style={{ background: selected.glowColor }}
          />

          {/* Secondary tilted device behind */}
          <div className="device-frame absolute left-2 top-6 w-[162px] -rotate-[6deg] rounded-[26px] p-1.5 opacity-90 transition-all duration-500 sm:left-2 sm:top-10 sm:w-[254px] sm:rounded-[38px] sm:p-2">
            <div className="overflow-hidden rounded-[20px] bg-black sm:rounded-[30px]">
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
          <div className="device-frame animate-float-slow relative z-10 ml-16 w-[196px] rounded-[30px] p-2 sm:ml-20 sm:w-[294px] sm:rounded-[42px] sm:p-2.5">
            <div className="overflow-hidden rounded-[22px] bg-black sm:rounded-[33px]">
              <img
                src={primaryScreen}
                alt={`${selected.name} live device screenshot`}
                className="aspect-[10/16] w-full object-cover object-top transition-opacity duration-300"
              />
            </div>
          </div>

          {/* Floating Liquid Glass live telemetry badge */}
          <div className="liquid-glass absolute bottom-6 right-0 z-20 hidden items-center gap-3 rounded-2xl px-4 py-2.5 sm:flex">
            <div className="flex h-5 items-end gap-0.5">
              <span className="animate-eq-1 h-full w-1 rounded-full bg-gradient-to-t from-zinc-500 to-[#f5f5f7]" />
              <span className="animate-eq-2 h-full w-1 rounded-full bg-gradient-to-t from-[#a69276] to-[#efe3d2]" />
              <span className="animate-eq-3 h-full w-1 rounded-full bg-gradient-to-t from-zinc-400 to-[#d8c7b0]" />
              <span className="animate-eq-4 h-full w-1 rounded-full bg-gradient-to-t from-[#b8a388] to-white" />
            </div>
            <div>
              <div className="text-[11px] font-semibold text-white">
                Liquid Glass · M3 Expressive
              </div>
              <div className="text-[10px] text-white/55">
                {activeApp === 'music' ? 'USB Direct · [bg:] Lyrics' : 'TV_SABR · Swipe-Up Fullscreen'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
