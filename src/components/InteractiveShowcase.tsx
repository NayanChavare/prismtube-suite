import { useState } from 'react';
import { Sliders, Sparkles, Usb, Waves } from 'lucide-react';

const LYRIC_LINES = [
  { text: "I didn't think you'd understand me", bg: null },
  { text: 'How could you ever even try?', bg: '(ever even try)' },
  { text: "I don't wanna tiptoe, but I don't wanna hide", bg: null },
  { text: "Just wanna let this story die, and I'll be alright", bg: '(be alright)' },
];

const OUTPUT_MODES = [
  {
    id: 'usb-direct',
    label: 'USB Direct',
    pill: 'libusb Driver',
    detail: 'Bit-perfect output directly to your USB DAC with hardware DAC volume control.',
    accent: 'from-[#d8c7b0]/22 via-zinc-300/8 to-transparent',
  },
  {
    id: 'dap-exclusive',
    label: 'DAP Exclusive',
    pill: 'AAudio Direct',
    detail: 'Exclusive high-resolution path to built-in digital audio player DACs.',
    accent: 'from-zinc-200/18 via-stone-400/10 to-transparent',
  },
  {
    id: 'usb-android',
    label: 'USB Android',
    pill: 'Android 14+',
    detail: 'Native Android bit-perfect mixer routing without system resampling.',
    accent: 'from-emerald-300/16 via-[#d8c7b0]/10 to-transparent',
  },
];

export function InteractiveShowcase() {
  const [activeLine, setActiveLine] = useState(0);
  const [activeMode, setActiveMode] = useState(0);
  const [crossfade, setCrossfade] = useState(6);

  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Interactive Synced Lyrics & Player Engine Card */}
        <div className="liquid-glass relative min-w-0 overflow-hidden rounded-[32px] p-6 sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -top-16 size-72 rounded-full bg-[#d8c7b0]/12 blur-3xl"
          />

          <div className="relative flex items-center justify-between gap-3">
            <span className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold text-white/85">
              <Sparkles className="size-3 text-[#d8c7b0]" />
              Interactive Lyrics Preview
            </span>
            <span className="text-[11px] font-medium text-white/50">Tap any line</span>
          </div>

          <div className="relative mt-6 space-y-2.5 rounded-2xl bg-black/45 p-5 ring-1 ring-white/10">
            {LYRIC_LINES.map((line, idx) => {
              const isActive = idx === activeLine;
              return (
                <button
                  key={line.text}
                  type="button"
                  onClick={() => setActiveLine(idx)}
                  className={`block w-full text-left transition-all duration-300 ${
                    isActive
                      ? 'scale-[1.01] text-white drop-shadow-[0_0_16px_rgba(255,255,255,0.35)]'
                      : 'text-white/30 hover:text-white/60'
                  }`}
                >
                  <span className="block text-lg font-bold tracking-tight sm:text-xl">
                    {line.text}
                  </span>
                  {line.bg && (
                    <span
                      className={`mt-0.5 block text-xs font-medium italic ${
                        isActive ? 'text-[#d8c7b0]/90' : 'text-white/25'
                      }`}
                    >
                      {line.bg}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="relative mt-5 grid grid-cols-3 gap-2.5">
            <div className="rounded-2xl bg-white/[0.04] p-3 ring-1 ring-white/10">
              <Usb className="size-4 text-[#d8c7b0]" />
              <div className="mt-2 text-xs font-semibold text-white">USB Direct</div>
              <div className="text-[11px] text-white/50">Bit-perfect DAC</div>
            </div>
            <div className="rounded-2xl bg-white/[0.04] p-3 ring-1 ring-white/10">
              <Waves className="size-4 text-zinc-200" />
              <div className="mt-2 text-xs font-semibold text-white">Crossfade</div>
              <div className="text-[11px] text-white/50">0–12s smooth mix</div>
            </div>
            <div className="rounded-2xl bg-white/[0.04] p-3 ring-1 ring-white/10">
              <Sliders className="size-4 text-emerald-300/90" />
              <div className="mt-2 text-xs font-semibold text-white">7-Band EQ</div>
              <div className="text-[11px] text-white/50">Dynamic Tone Pad</div>
            </div>
          </div>
        </div>

        {/* Interactive Bit-Perfect Output & Crossfade Showcase */}
        <div className="liquid-glass relative flex min-w-0 flex-col justify-between overflow-hidden rounded-[32px] p-6 sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -bottom-16 size-72 rounded-full bg-zinc-300/10 blur-3xl"
          />

          <div className="relative">
            <span className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold text-white/85">
              PT Music Audio Engine
            </span>
            <h3 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Bit-perfect output,
              <span className="text-white/55"> tuned to your gear.</span>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/60">
              Send lossless PCM straight to an external USB DAC, dial in 32-bit float precision,
              or sculpt your sound with the Tone Pad and 7-band equalizer.
            </p>
          </div>

          <div className="relative mt-5 space-y-2.5">
            {OUTPUT_MODES.map((mode, idx) => {
              const selected = idx === activeMode;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setActiveMode(idx)}
                  className={`relative flex w-full items-center justify-between gap-4 overflow-hidden rounded-2xl px-4 py-3 text-left transition-all duration-300 ${
                    selected
                      ? 'bg-white/12 ring-1 ring-white/25 shadow-lg'
                      : 'bg-white/[0.04] ring-1 ring-white/10 hover:bg-white/[0.07]'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-r ${mode.accent} ${
                      selected ? 'opacity-100' : 'opacity-45'
                    }`}
                  />
                  <div className="relative min-w-0">
                    <div className="text-sm font-bold text-white">{mode.label}</div>
                    <div className="mt-0.5 text-[11px] leading-snug text-white/65">
                      {mode.detail}
                    </div>
                  </div>
                  <span className="relative shrink-0 rounded-full bg-black/40 px-2.5 py-1 text-[10px] font-semibold text-white/85 ring-1 ring-white/15">
                    {mode.pill}
                  </span>
                </button>
              );
            })}

            {/* Interactive Crossfade preview slider */}
            <div className="flex items-center justify-between gap-4 rounded-2xl bg-black/40 px-4 py-3 ring-1 ring-white/10">
              <label
                htmlFor="crossfade-preview"
                className="text-xs font-semibold text-white/85 shrink-0"
              >
                Crossfade · {crossfade === 0 ? 'Off' : `${crossfade}s`}
              </label>
              <input
                id="crossfade-preview"
                type="range"
                min={0}
                max={12}
                value={crossfade}
                onChange={(e) => setCrossfade(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer accent-[#d8c7b0]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
