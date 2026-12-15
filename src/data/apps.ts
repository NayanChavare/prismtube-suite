export type AppId = 'prismtube' | 'music';

export interface ReleaseAsset {
  name: string;
  arch: string;
  recommended?: boolean;
  sizeBytes: number;
  url: string;
}

export interface AppReleaseInfo {
  tagName: string;
  releaseUrl: string;
  publishedAt: string;
  stars: number;
  assets: ReleaseAsset[];
}

export interface AppDefinition {
  id: AppId;
  name: string;
  shortName: string;
  packageName: string;
  tagline: string;
  description: string;
  repoSlug: string;
  repoUrl: string;
  logoSrc: string;
  accentGradient: string;
  glowColor: string;
  badgeText: string;
  highlights: string[];
  fallbackRelease: AppReleaseInfo;
}

export const APPS: Record<AppId, AppDefinition> = {
  prismtube: {
    id: 'prismtube',
    name: 'PrismTube',
    shortName: 'PrismTube',
    packageName: 'com.prismtube.app',
    tagline: 'Aesthetic YouTube Video Client',
    description:
      'Ad-free YouTube video, Shorts, and live HLS streaming wrapped in a translucent Liquid Glass UI with Picture-in-Picture, multi-account Google sign-in, and background playback.',
    repoSlug: 'NayanChavare/PrismTube',
    repoUrl: 'https://github.com/NayanChavare/PrismTube',
    logoSrc: './images/prismtube-logo.png',
    accentGradient: 'from-rose-400 via-pink-500 to-red-500',
    glowColor: 'rgba(250, 45, 72, 0.34)',
    badgeText: 'YouTube Video Client',
    highlights: [
      'Morphe TV_SABR stream spoofing & ad-free playback',
      'Interactive Watch & Shorts player (2x hold, ±10s tap, 0.5x–3x)',
      'Auto Picture-in-Picture & Media3 background playback',
      'Multi-account Google login, Brand channels & Drive backup',
    ],
    fallbackRelease: {
      tagName: 'v3.6.1',
      releaseUrl: 'https://github.com/NayanChavare/PrismTube/releases/tag/v3.6.1',
      publishedAt: '2026-12-14T19:25:58Z',
      stars: 2,
      assets: [
        {
          name: 'PrismTube-v3.6.1_arm64-v8a.apk',
          arch: 'arm64-v8a',
          recommended: true,
          sizeBytes: 18976587,
          url: 'https://github.com/NayanChavare/PrismTube/releases/download/v3.6.1/PrismTube-v3.6.1_arm64-v8a.apk',
        },
        {
          name: 'PrismTube-v3.6.1.apk',
          arch: 'Universal',
          sizeBytes: 25713469,
          url: 'https://github.com/NayanChavare/PrismTube/releases/download/v3.6.1/PrismTube-v3.6.1.apk',
        },
        {
          name: 'PrismTube-v3.6.1_armeabi-v7a.apk',
          arch: 'armeabi-v7a',
          sizeBytes: 18529517,
          url: 'https://github.com/NayanChavare/PrismTube/releases/download/v3.6.1/PrismTube-v3.6.1_armeabi-v7a.apk',
        },
      ],
    },
  },
  music: {
    id: 'music',
    name: 'PrismTube Music',
    shortName: 'PT Music',
    packageName: 'com.prismtube.music',
    tagline: 'Apple-Music-Inspired Streaming',
    description:
      'A clean, frosted-glass YouTube Music client featuring word-synced lyrics, gapless crossfade, Automix, bit-perfect USB DAC output, dynamic EQ, Android Auto, and Replay cards.',
    repoSlug: 'NayanChavare/PrismTube-Music',
    repoUrl: 'https://github.com/NayanChavare/PrismTube-Music',
    logoSrc: './images/ptmusic-logo.png',
    accentGradient: 'from-sky-400 via-fuchsia-400 to-rose-400',
    glowColor: 'rgba(168, 85, 247, 0.34)',
    badgeText: 'YouTube Music Client',
    highlights: [
      'Word-synced, romanized & translated lyrics from 10+ providers',
      'Bit-perfect USB DAC exclusive mode & gapless 0–12s crossfade',
      'Dynamic Tone Pad + 7-band EQ, Dolby Atmos & Spatial Audio',
      'Offline downloads, Android Auto, Google Cast & Replay stats',
    ],
    fallbackRelease: {
      tagName: 'v3.6.1',
      releaseUrl: 'https://github.com/NayanChavare/PrismTube-Music/releases/tag/v3.6.1',
      publishedAt: '2026-12-14T19:48:46Z',
      stars: 1,
      assets: [
        {
          name: 'PTMusic-v3.6.1_arm64-v8a.apk',
          arch: 'arm64-v8a',
          recommended: true,
          sizeBytes: 22818641,
          url: 'https://github.com/NayanChavare/PrismTube-Music/releases/download/v3.6.1/PTMusic-v3.6.1_arm64-v8a.apk',
        },
        {
          name: 'PTMusic-v3.6.1.apk',
          arch: 'Universal',
          sizeBytes: 27743809,
          url: 'https://github.com/NayanChavare/PrismTube-Music/releases/download/v3.6.1/PTMusic-v3.6.1.apk',
        },
        {
          name: 'PTMusic-v3.6.1_armeabi-v7a.apk',
          arch: 'armeabi-v7a',
          sizeBytes: 21872295,
          url: 'https://github.com/NayanChavare/PrismTube-Music/releases/download/v3.6.1/PTMusic-v3.6.1_armeabi-v7a.apk',
        },
      ],
    },
  },
};

export interface ScreenshotItem {
  id: string;
  app: AppId;
  title: string;
  caption: string;
  src: string;
  tag: string;
  glow: string;
}

export const SCREENSHOTS: ScreenshotItem[] = [
  {
    id: 'ptm-now-playing',
    app: 'music',
    title: 'Edge-to-Edge Now Playing',
    caption:
      'Immersive artwork fading seamlessly into adaptive dynamic gradients with Cast & device output controls.',
    src: './images/ptm-now-playing.webp',
    tag: 'Now Playing',
    glow: 'rgba(217, 119, 6, 0.28)',
  },
  {
    id: 'ptm-lyrics',
    app: 'music',
    title: 'Word-Synced & Translated Lyrics',
    caption:
      'Blurred artwork backdrop with Apple-inspired line focus, multi-provider sync, and instant translation.',
    src: './images/ptm-lyrics.webp',
    tag: 'Synced Lyrics',
    glow: 'rgba(180, 83, 9, 0.28)',
  },
  {
    id: 'pt-watch',
    app: 'prismtube',
    title: 'Distraction-Free Watch Player',
    caption:
      'Frosted overlay controls, 0.5x–3x playback speed, multi-language audio tracks, looping, and instant fullscreen.',
    src: './images/pt-watch.webp',
    tag: 'Video Player',
    glow: 'rgba(250, 45, 72, 0.26)',
  },
  {
    id: 'ptm-home',
    app: 'music',
    title: 'Refracting Liquid Glass Bars',
    caption:
      'Real-time backdrop blur & lens refraction across the floating miniplayer and 5-tab navigation dock.',
    src: './images/ptm-home.webp',
    tag: 'PT Music Home',
    glow: 'rgba(168, 85, 247, 0.28)',
  },
  {
    id: 'pt-search',
    app: 'prismtube',
    title: 'Unified Search & Filters',
    caption:
      'Frosted filter pills for Videos, Shorts, Channels, and Playlists above a floating miniplayer.',
    src: './images/pt-search.webp',
    tag: 'PrismTube Search',
    glow: 'rgba(244, 63, 94, 0.25)',
  },
  {
    id: 'ptm-radio',
    app: 'music',
    title: 'Personalized Radio & Mixes',
    caption:
      'Supermix, Discover Mix, Replay Mix, and mood-curated stations ready with one tap.',
    src: './images/ptm-radio.webp',
    tag: 'Radio & Mixes',
    glow: 'rgba(56, 189, 248, 0.25)',
  },
];

export const INTEGRATIONS = [
  { name: 'YouTube & Music', detail: 'InnerTube + TV_SABR' },
  { name: 'Morphe Patches', detail: 'Ad-Free Stream Engine' },
  { name: 'USB DAC Direct', detail: 'Bit-Perfect Hardware' },
  { name: '7-Band & Tone EQ', detail: 'Dynamic + Manual Curves' },
  { name: 'Dolby Atmos', detail: 'Spatial Audio Support' },
  { name: 'Google Cast', detail: 'TV & Speaker Output' },
  { name: 'Android Auto', detail: 'Dashboard & Steering' },
  { name: 'Picture-in-Picture', detail: 'Auto-PiP on Exit' },
  { name: 'Google Drive', detail: 'Cloud App Backup' },
  { name: 'WebDAV Sync', detail: 'Self-Hosted Library' },
];

export interface BentoFeature {
  title: string;
  subtitle: string;
  badge: string;
  app: 'both' | AppId;
  metrics: string[];
}

export const BENTO_FEATURES: BentoFeature[] = [
  {
    badge: 'Liquid Glass UI',
    title: 'True Backdrop Refraction',
    subtitle:
      'Built on Kyant0/backdrop RenderEffects and Haze translucent surfaces. Floating bars sample and refract whatever artwork or video scrolls beneath them.',
    app: 'both',
    metrics: ['RenderEffect Blur', 'Dynamic Palettes'],
  },
  {
    badge: 'Morphe Engine',
    title: 'Ad-Free SABR & HLS',
    subtitle:
      'Powered by Morphe stream spoofing (TV_SABR), incremental UMP streaming, live HLS playback, and BotGuard PoToken minting without heavy extractors.',
    app: 'both',
    metrics: ['TV_SABR Default', 'Zero Ads'],
  },
  {
    badge: '10+ Lyrics Sources',
    title: 'Every Word Lit On Time',
    subtitle:
      'Synchronized line and word-level lyrics pulled from LRCLIB, BetterLyrics, SimpMusic, BiniLyrics, LyricsPlus, Genius, and more with romanization.',
    app: 'music',
    metrics: ['Word-Level Sync', 'Auto Translate'],
  },
  {
    badge: 'PiP & Gestures',
    title: 'Video Built for One Hand',
    subtitle:
      'Auto-enter Picture-in-Picture on exit, double-tap ±10s seek, press-and-hold 2x speed, Shorts comments, captions, and multi-audio track switching.',
    app: 'prismtube',
    metrics: ['0.5x–3x Speed', 'Auto-PiP'],
  },
  {
    badge: 'Audiophile Output',
    title: 'Bit-Perfect USB DAC & Automix',
    subtitle:
      'Bypass Android resampling with USB Direct, DAP Exclusive, or USB Android 14+ output, 32-bit float PCM, 0–12s gapless crossfade, and Automix.',
    app: 'music',
    metrics: ['32-bit Float', 'USB Direct'],
  },
  {
    badge: 'Accounts & Offline',
    title: 'Your Library, Anywhere',
    subtitle:
      'Multi-account Google & Brand channel switching, offline downloads with embedded tags in Music/PT Music, Google Drive & WebDAV backup, and Replay cards.',
    app: 'both',
    metrics: ['Drive & WebDAV', 'Offline FLAC/Opus'],
  },
];

export function formatBytes(bytes: number): string {
  if (!bytes) return '';
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}
