import { useState } from 'react';
import { Sparkles, Sliders, Usb, Waves } from 'lucide-react';

const LYRIC_LINES = [
  "I didn't think you'd understand me",
  'How could you ever even try?',
  "I don't wanna tiptoe, but I don't wanna hide",
  "Just wanna let this story die, and I'll be alright",
];

const REPLAY_CARDS = [
  {
    label: 'Listening Time',
    metric: '48,326',
    unit: 'minutes streamed',
    accent: 'from-rose-500/35 via-fuchsia-500/20 to-transparent',
    pill: 'Top 1% Listener',
  },
  {
    label: 'Top Artist',
    metric: 'Ariana Grande',
    unit: '1,284 plays · 3,672 min',
    accent: 'from-purple-500/35 via-sky-500/20 to-transparent',
    pill: 'Replay Card',
  },
  {
    label: 'Top Track',
    metric: 'Yellow',
    unit: 'Coldplay · 214 plays',
    accent: 'from-amber-500/35 via-rose-500/20 to-transparent',
    pill: 'Shareable Poster',
  },
];

export function InteractiveShowcase() {
  const [activeLine, setActiveLine] = useState(0);
  const [activeCard, setActiveCard] = useState(0);

  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Interactive Synced Lyrics & Audio Engine Card */}
        <div className="liquid-glass relative overflow-hidden rounded-[32px] p-6 sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -top-16 size-72 rounded-full bg-amber-500/15 blur-3xl"
          />

          <div className="relative flex items-center justify-between gap-3">
            <span className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold text-white/85">
              <Sparkles className="size-3 text-amber-300" />
              Interactive Lyrics Preview
            </span>
            <span className="text-[11px] font-medium text-white/50">Tap any line</span>
          </div>

          <div className="relative mt-6 space-y-2.5 rounded-2xl bg-black/45 p-5 ring-1 ring-white/10">
            {LYRIC_LINES.map((line, idx) => {
              const isActive = idx === activeLine;
              return (
                <button
                  key={line}
                  type="button"
                  onClick={() => setActiveLine(idx)}
                  className={`block w-full text-left text-lg font-bold tracking-tight transition-all duration-300 sm:text-xl ${
                    isActive
                      ? 'scale-[1.01] text-white drop-shadow-[0_0_16px_rgba(255,255,255,0.35)]'
                      : 'text-white/30 hover:text-white/60'
                  }`}
                >
                  {line}
                </button>
              );
            })}
          </div>

          <div className="relative mt-5 grid grid-cols-3 gap-2.5">
            <div className="rounded-2xl bg-white/[0.04] p-3 ring-1 ring-white/10">
              <Usb className="size-4 text-sky-400" />
              <div className="mt-2 text-xs font-semibold text-white">USB Direct</div>
              <div className="text-[11px] text-white/50">Bit-perfect DAC</div>
            </div>
            <div className="rounded-2xl bg-white/[0.04] p-3 ring-1 ring-white/10">
              <Waves className="size-4 text-fuchsia-400" />
              <div className="mt-2 text-xs font-semibold text-white">Automix</div>
              <div className="text-[11px] text-white/50">0–12s crossfade</div>
            </div>
            <div className="rounded-2xl bg-white/[0.04] p-3 ring-1 ring-white/10">
              <Sliders className="size-4 text-rose-400" />
              <div className="mt-2 text-xs font-semibold text-white">7-Band EQ</div>
              <div className="text-[11px] text-white/50">Dynamic Tone Pad</div>
            </div>
          </div>
        </div>

        {/* Interactive Replay Cards */}
        <div className="liquid-glass relative flex flex-col justify-between overflow-hidden rounded-[32px] p-6 sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -bottom-16 size-72 rounded-full bg-fuchsia-500/18 blur-3xl"
          />

          <div className="relative">
            <span className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold text-white/85">
              PT Music Replay
            </span>
            <h3 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Your year in music,
              <span className="text-white/55"> in your pocket.</span>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/60">
              Replay tracks every minute, track, and artist locally on your device and turns them
              into shareable frosted-glass story cards.
            </p>
          </div>

          <div className="relative mt-6 space-y-2.5">
            {REPLAY_CARDS.map((card, idx) => {
              const selected = idx === activeCard;
              return (
                <button
                  key={card.label}
                  type="button"
                  onClick={() => setActiveCard(idx)}
                  className={`relative flex w-full items-center justify-between overflow-hidden rounded-2xl px-4 py-3.5 text-left transition-all duration-300 ${
                    selected
                      ? 'bg-white/12 ring-1 ring-white/25 shadow-lg'
                      : 'bg-white/[0.04] ring-1 ring-white/10 hover:bg-white/[0.07]'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-r ${card.accent} ${
                      selected ? 'opacity-100' : 'opacity-45'
                    }`}
                  />
                  <div className="relative">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-white/55">
                      {card.label}
                    </div>
                    <div className="mt-0.5 text-lg font-bold tracking-tight text-white">
                      {card.metric}
                    </div>
                  </div>
                  <div className="relative text-right">
                    <span className="rounded-full bg-black/35 px-2.5 py-1 text-[10px] font-semibold text-white/85 ring-1 ring-white/15">
                      {card.pill}
                    </span>
                    <div className="mt-1 text-[11px] text-white/60">{card.unit}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
