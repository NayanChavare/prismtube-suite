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
    accentGradient: 'from-[#f5f5f7] via-[#e4e4e7] to-[#a1a1aa]',
    glowColor: 'rgba(212, 212, 216, 0.16)',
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
      'A clean, frosted-glass YouTube Music client featuring word-synced lyrics, gapless crossfade, bit-perfect USB DAC output, dynamic EQ, Android Auto, Google Cast, and WebDAV/SMB support.',
    repoSlug: 'NayanChavare/PrismTube-Music',
    repoUrl: 'https://github.com/NayanChavare/PrismTube-Music',
    logoSrc: './images/ptmusic-logo.png',
    accentGradient: 'from-[#f5f5f7] via-[#e4d5c0] to-[#b89f80]',
    glowColor: 'rgba(216, 199, 176, 0.2)',
    badgeText: 'YouTube Music Client',
    highlights: [
      'Word-synced, romanized & translated lyrics from 10+ providers',
      'Bit-perfect USB DAC exclusive mode & 0–12s crossfade',
      'Dynamic Tone Pad + 7-band EQ, Dolby Atmos & Spatial Audio',
      'Offline downloads, WebDAV / SMB shares, Android Auto & Cast',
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
    glow: 'rgba(216, 199, 176, 0.18)',
  },
  {
    id: 'ptm-lyrics',
    app: 'music',
    title: 'Word-Synced & Translated Lyrics',
    caption:
      'Blurred artwork backdrop with Apple-inspired line focus, multi-provider sync, and instant translation.',
    src: './images/ptm-lyrics.webp',
    tag: 'Synced Lyrics',
    glow: 'rgba(198, 176, 146, 0.18)',
  },
  {
    id: 'pt-watch',
    app: 'prismtube',
    title: 'Distraction-Free Watch Player',
    caption:
      'Frosted overlay controls, 0.5x–3x playback speed, multi-language audio tracks, looping, and instant fullscreen.',
    src: './images/pt-watch.webp',
    tag: 'Video Player',
    glow: 'rgba(212, 212, 216, 0.16)',
  },
  {
    id: 'ptm-home',
    app: 'music',
    title: 'Refracting Liquid Glass Bars',
    caption:
      'Real-time backdrop blur & lens refraction across the floating miniplayer and 5-tab navigation dock.',
    src: './images/ptm-home.webp',
    tag: 'PT Music Home',
    glow: 'rgba(163, 184, 172, 0.18)',
  },
  {
    id: 'pt-search',
    app: 'prismtube',
    title: 'Unified Search & Filters',
    caption:
      'Frosted filter pills for Videos, Shorts, Channels, and Playlists above a floating miniplayer.',
    src: './images/pt-search.webp',
    tag: 'PrismTube Search',
    glow: 'rgba(228, 228, 231, 0.14)',
  },
  {
    id: 'ptm-radio',
    app: 'music',
    title: 'Radio & Personalized Mixes',
    caption:
      'Supermix, Discover Mix, My Mixes, and mood-curated stations ready with one tap.',
    src: './images/ptm-radio.webp',
    tag: 'Radio & Mixes',
    glow: 'rgba(208, 198, 182, 0.16)',
  },
];

export const INTEGRATIONS = [
  { name: 'YouTube & Music', detail: 'InnerTube + TV_SABR' },
  { name: 'Morphe Spoofing', detail: 'Ad-Free Stream Engine' },
  { name: 'USB DAC Direct', detail: 'Bit-Perfect Hardware' },
  { name: '7-Band & Tone EQ', detail: 'Dynamic + Manual Curves' },
  { name: 'Dolby Atmos', detail: 'Spatial Audio Support' },
  { name: 'Google Cast', detail: 'TV & Speaker Output' },
  { name: 'Android Auto', detail: 'Dashboard & Steering' },
  { name: 'Home Widgets', detail: '2×2, 4×2 & Pill' },
  { name: 'Google Drive', detail: 'Cloud App Backup' },
  { name: 'WebDAV & SMB', detail: 'Self-Hosted & LAN' },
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
    badge: 'Multi-Source Lyrics',
    title: 'Every Word Lit On Time',
    subtitle:
      'Synchronized line and word-level lyrics pulled from multiple providers with inline translation, romanization, and animated cover art.',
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
    title: 'Bit-Perfect USB DAC & EQ',
    subtitle:
      'Bypass Android resampling with USB Direct, DAP Exclusive, or USB Android 14+ output, 32-bit float PCM, 0–12s crossfade, and 7-band + Tone Pad EQ.',
    app: 'music',
    metrics: ['32-bit Float', 'USB Direct'],
  },
  {
    badge: 'Offline & Cloud',
    title: 'Local, LAN & Drive Ready',
    subtitle:
      'Multi-account Google & Brand channel switching, offline downloads, local folder playback, WebDAV & SMB shares, and Google Drive backup.',
    app: 'both',
    metrics: ['Drive Backup', 'WebDAV & SMB'],
  },
];

export function formatBytes(bytes: number): string {
  if (!bytes) return '';
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}
