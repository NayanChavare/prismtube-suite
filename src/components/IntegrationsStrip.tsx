import {
  Disc3,
  Radio,
  ShieldCheck,
  Cast,
  Car,
  Usb,
  HardDrive,
  MessageSquare,
  AudioLines,
  PlayCircle,
} from 'lucide-react';
import { INTEGRATIONS } from '../data/apps';

const ICONS = [
  PlayCircle,
  ShieldCheck,
  Disc3,
  MessageSquare,
  Radio,
  AudioLines,
  Cast,
  Car,
  Usb,
  HardDrive,
];

export function IntegrationsStrip() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
      <div className="text-center">
        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">
          Plays nicely with everything you already use.
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-white/60 sm:text-base">
          Morphe stream spoofing, Spotify playlist sync, Discord Rich Presence, Last.fm &amp;
          ListenBrainz scrobbling, Google Cast, Android Auto, and USB DAC output — all built in.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {INTEGRATIONS.map((item, idx) => {
          const Icon = ICONS[idx % ICONS.length];
          return (
            <div
              key={item.name}
              className="liquid-glass-pill flex flex-col items-center justify-center rounded-2xl px-3 py-4 text-center transition-transform duration-300 hover:-translate-y-0.5"
            >
              <div className="mb-2.5 flex size-10 items-center justify-center rounded-xl bg-white/8 text-white ring-1 ring-white/10">
                <Icon className="size-5" />
              </div>
              <div className="text-[13px] font-semibold text-white">{item.name}</div>
              <div className="mt-0.5 text-[11px] text-white/50">{item.detail}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
