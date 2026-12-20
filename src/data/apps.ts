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
      'Ad-free YouTube video, Shorts, and live HLS streaming with Material 3 Expressive dynamic color, QPR2 artwork-matched Liquid Glass, fluid player morphs, and swipe-up fullscreen.',
    repoSlug: 'NayanChavare/PrismTube',
    repoUrl: 'https://github.com/NayanChavare/PrismTube',
    logoSrc: './images/prismtube-logo.png',
    accentGradient: 'from-[#f5f5f7] via-[#e4e4e7] to-[#a1a1aa]',
    glowColor: 'rgba(212, 212, 216, 0.16)',
    badgeText: 'YouTube Video Client',
    highlights: [
      'Material 3 Expressive, QPR2 glass & channel-matched tinting (Android 12+)',
      'Fluid mini-player morph, swipe-up fullscreen & 45s warm video resume',
      'Morphe v2.6 TV_SABR spoofing, Shorts, PiP & capped SABR memory',
      'News-free Home feed, progressive channel open & H:MM:SS durations',
    ],
    fallbackRelease: {
      tagName: 'v3.6.2.1',
      releaseUrl: 'https://github.com/NayanChavare/PrismTube/releases/tag/v3.6.2.1',
      publishedAt: '2026-12-18T16:41:10Z',
      stars: 2,
      assets: [
        {
          name: 'PrismTube-v3.6.2.1_arm64-v8a.apk',
          arch: 'arm64-v8a',
          recommended: true,
          sizeBytes: 18976595,
          url: 'https://github.com/NayanChavare/PrismTube/releases/download/v3.6.2.1/PrismTube-v3.6.2.1_arm64-v8a.apk',
        },
        {
          name: 'PrismTube-v3.6.2.1.apk',
          arch: 'Universal',
          sizeBytes: 25713477,
          url: 'https://github.com/NayanChavare/PrismTube/releases/download/v3.6.2.1/PrismTube-v3.6.2.1.apk',
        },
        {
          name: 'PrismTube-v3.6.2.1_armeabi-v7a.apk',
          arch: 'armeabi-v7a',
          sizeBytes: 18529525,
          url: 'https://github.com/NayanChavare/PrismTube/releases/download/v3.6.2.1/PrismTube-v3.6.2.1_armeabi-v7a.apk',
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
      'A frosted-glass YouTube Music client with Material 3 Expressive theming, artwork-matched QPR2 blur, [bg:] backing-vocal lyrics, bit-perfect USB DAC audio, and WebDAV/SMB support.',
    repoSlug: 'NayanChavare/PrismTube-Music',
    repoUrl: 'https://github.com/NayanChavare/PrismTube-Music',
    logoSrc: './images/ptmusic-logo.png',
    accentGradient: 'from-[#f5f5f7] via-[#e4d5c0] to-[#b89f80]',
    glowColor: 'rgba(216, 199, 176, 0.2)',
    badgeText: 'YouTube Music Client',
    highlights: [
      'Material 3 Expressive & seamless artwork-matched glass tinting (API 31+)',
      'Word-synced lyrics with [bg:] backing vocals & stricter multi-source matching',
      'Bit-perfect USB DAC, call-safe resume, 0–12s crossfade & 7-band EQ',
      'Reordered Library, expanded WAV/SAF local scan, WebDAV/SMB & Cast',
    ],
    fallbackRelease: {
      tagName: 'v3.6.2.1',
      releaseUrl: 'https://github.com/NayanChavare/PrismTube-Music/releases/tag/v3.6.2.1',
      publishedAt: '2026-12-18T08:16:40Z',
      stars: 1,
      assets: [
        {
          name: 'PTMusic-v3.6.2.1_arm64-v8a.apk',
          arch: 'arm64-v8a',
          recommended: true,
          sizeBytes: 22834969,
          url: 'https://github.com/NayanChavare/PrismTube-Music/releases/download/v3.6.2.1/PTMusic-v3.6.2.1_arm64-v8a.apk',
        },
        {
          name: 'PTMusic-v3.6.2.1.apk',
          arch: 'Universal',
          sizeBytes: 27760137,
          url: 'https://github.com/NayanChavare/PrismTube-Music/releases/download/v3.6.2.1/PTMusic-v3.6.2.1.apk',
        },
        {
          name: 'PTMusic-v3.6.2.1_armeabi-v7a.apk',
          arch: 'armeabi-v7a',
          sizeBytes: 21888623,
          url: 'https://github.com/NayanChavare/PrismTube-Music/releases/download/v3.6.2.1/PTMusic-v3.6.2.1_armeabi-v7a.apk',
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
      'Blurred artwork backdrop with Apple-inspired line focus, [bg:] backing vocals, and instant translation.',
    src: './images/ptm-lyrics.webp',
    tag: 'Synced Lyrics',
    glow: 'rgba(198, 176, 146, 0.18)',
  },
  {
    id: 'pt-watch',
    app: 'prismtube',
    title: 'Distraction-Free Watch Player',
    caption:
      'Frosted overlay controls, swipe-up fullscreen, 0.5x–3x playback speed, multi-language audio, and looping.',
    src: './images/pt-watch.webp',
    tag: 'Video Player',
    glow: 'rgba(212, 212, 216, 0.16)',
  },
  {
    id: 'ptm-home',
    app: 'music',
    title: 'Refracting Liquid Glass Bars',
    caption:
      'Real-time QPR2 tinted blur & lens refraction across the floating miniplayer and 5-tab navigation dock.',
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
  { name: 'Liquid Glass UI', detail: 'QPR2 Blur & Refraction' },
  { name: 'Material 3 Expressive', detail: 'Dynamic · Android 12+' },
  { name: 'Morphe v2.6 Spoofing', detail: 'TV_SABR & Ad-Free' },
  { name: 'USB DAC Direct', detail: 'Bit-Perfect Hardware' },
  { name: '7-Band & Tone EQ', detail: 'Dynamic + Manual Curves' },
  { name: 'Dolby Atmos', detail: 'Fixed Stereo Spatial' },
  { name: 'Picture-in-Picture', detail: 'Auto-PiP & Warm Resume' },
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
    badge: 'Dual Design System',
    title: 'Liquid Glass + M3 Expressive',
    subtitle:
      'Ships with both frosted QPR2 Liquid Glass (unified 24/22/26dp blur, anchored menus & artwork-matched bar tinting) and Material 3 Expressive (wallpaper-tinted surfaces, 22dp cards & expressive switches on Android 12+).',
    app: 'both',
    metrics: ['Liquid Glass', 'M3 Expressive'],
  },
  {
    badge: 'Fluid Player Motion',
    title: 'Morphs & Instant Resume',
    subtitle:
      'Direct container morphing from the mini-player pill into the full player. PrismTube adds swipe-up fullscreen, single-TextureView transitions, and 45s warm video track retention.',
    app: 'both',
    metrics: ['Mini → Player Morph', 'Swipe-Up Fullscreen'],
  },
  {
    badge: 'Upgraded Lyrics',
    title: 'Backing Vocals & Tighter Sync',
    subtitle:
      'Normalized title, version, artist, and duration checks across KuGou, LRCLIB, Unison, and Genius, plus LRC [bg:] backing vocal rows, closing syllable cleanup, and translation.',
    app: 'music',
    metrics: ['[bg:] Backing Vocals', 'Stricter Matching'],
  },
  {
    badge: 'Morphe & Stability',
    title: 'Lean SABR, Longer Sessions',
    subtitle:
      'Updated Morphe v2.6 clients with capped SABR chunk RAM (6 MB/handle, 24 MB global), onTrimMemory cleanup, flicker-free Shorts transitions, and a news-free Home feed.',
    app: 'prismtube',
    metrics: ['24 MB SABR Cap', 'No News Clutter'],
  },
  {
    badge: 'Audiophile & Calls',
    title: 'Bit-Perfect DAC & Call Resume',
    subtitle:
      'USB Direct, DAP Exclusive, and USB Android 14+ output, 32-bit float PCM, fixed Dolby Atmos/Spatial coexistence, 0–12s crossfade, and CallPlaybackTracker for clean post-call resume.',
    app: 'music',
    metrics: ['Call-Safe Playback', 'USB Direct'],
  },
  {
    badge: 'Library & Cold Start',
    title: 'Faster Caching & Local Scan',
    subtitle:
      'Disk-backed account avatar caching on cold start, persistent Library caching, reordered Library layout, broader WAV/SAF local scanning, WebDAV/SMB shares, and Drive backup.',
    app: 'both',
    metrics: ['Avatar Disk Cache', 'WAV & SAF Scan'],
  },
];

export interface UpdateItem {
  app: AppId;
  badge: string;
  title: string;
  summary: string;
  commit: string;
  commitUrl: string;
  date: string;
}

export const LATEST_UPDATES: UpdateItem[] = [
  {
    app: 'prismtube',
    badge: 'QPR2 Glass',
    title: 'Channel-Matched Tinting & Cleaner Home Grid',
    summary:
      'Aligned QPR2 glass tint, opacity, and anchored popover motion with PT Music, propagated YouTube channel artwork colors into bars/menus, coalesced Home video grids, and themed dialogs.',
    commit: 'a51d3d1',
    commitUrl: 'https://github.com/NayanChavare/PrismTube/commit/a51d3d1',
    date: 'Dec 20, 2026',
  },
  {
    app: 'prismtube',
    badge: 'M3E & Morphs',
    title: 'Material 3 Expressive, Avatar Cache & Swipe-Up Fullscreen',
    summary:
      'Enabled dynamic Material 3 Expressive on Android 12+, added disk-cached profile avatars, fluid mini-player-to-Watch morphing, swipe-up fullscreen, and 45s warm video resume.',
    commit: '4c3942a',
    commitUrl: 'https://github.com/NayanChavare/PrismTube/commit/4c3942a',
    date: 'Dec 20, 2026',
  },
  {
    app: 'prismtube',
    badge: 'Feed & Memory',
    title: 'News-Free Home, H:MM:SS & Capped SABR Buffers',
    summary:
      'Filtered Top/Breaking News shelves out of Home, switched 1hr+ videos to H:MM:SS, capped SABR RAM buffers (24 MB global), eliminated Shorts transition flicker, and upgraded Up Next to hq720.',
    commit: '40604fd',
    commitUrl: 'https://github.com/NayanChavare/PrismTube/commit/40604fd',
    date: 'Dec 16–18, 2026',
  },
  {
    app: 'music',
    badge: 'v4.0.0 on main',
    title: 'Artwork-Matched Glass, Unified Blur & Liked Music Cleanup',
    summary:
      'Added seamless album/artist/song glass tinting across bars and menus, unified QPR2 blur radii (24/22/26dp), trigger-anchored menu motion, and stopped Suggested songs on Liked Music.',
    commit: 'a756626',
    commitUrl: 'https://github.com/NayanChavare/PrismTube-Music/commit/a756626',
    date: 'Dec 20, 2026',
  },
  {
    app: 'music',
    badge: 'Lyrics & M3E',
    title: '[bg:] Backing Vocals, M3 Expressive & Spatial Atmos Fix',
    summary:
      'Enabled Material 3 Expressive on Android 12+, parsed LRC [bg:] backing vocals with closing syllable cleanup, guarded shared OkHttp dispatcher lifetime, and fixed stereo Spatial Audio with stale Atmos tags.',
    commit: 'c501b9a',
    commitUrl: 'https://github.com/NayanChavare/PrismTube-Music/commit/c501b9a',
    date: 'Dec 20, 2026',
  },
  {
    app: 'music',
    badge: 'Playback & Library',
    title: 'Call-Safe Resume, Expanded Local Scan & Tighter Lyrics',
    summary:
      'Added CallPlaybackTracker for reliable post-call resume, broadened local scans (removed IS_MUSIC filter, added WAV/SAF), reordered Library, removed subscriber counts, and tightened multi-provider lyrics matching.',
    commit: 'e870825',
    commitUrl: 'https://github.com/NayanChavare/PrismTube-Music/commit/e870825',
    date: 'Dec 16–18, 2026',
  },
];

export function formatBytes(bytes: number): string {
  if (!bytes) return '';
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}
