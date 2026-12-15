import { useEffect, useState } from 'react';
import { APPS, AppId, AppReleaseInfo, ReleaseAsset } from '../data/apps';

interface LiveState {
  releases: Record<AppId, AppReleaseInfo>;
  loading: boolean;
}

const CACHE_KEY = 'prismtube_releases_v1';
const CACHE_TTL_MS = 1000 * 60 * 15; // 15 minutes

function parseArch(filename: string): { arch: string; recommended: boolean } {
  if (filename.includes('arm64-v8a')) return { arch: 'arm64-v8a', recommended: true };
  if (filename.includes('armeabi-v7a')) return { arch: 'armeabi-v7a', recommended: false };
  if (filename.includes('x86_64')) return { arch: 'x86_64', recommended: false };
  return { arch: 'Universal', recommended: false };
}

function sortAssets(assets: ReleaseAsset[]): ReleaseAsset[] {
  const order: Record<string, number> = {
    'arm64-v8a': 0,
    Universal: 1,
    'armeabi-v7a': 2,
    x86_64: 3,
  };
  return [...assets].sort((a, b) => (order[a.arch] ?? 9) - (order[b.arch] ?? 9));
}

async function fetchAppRelease(id: AppId): Promise<AppReleaseInfo> {
  const def = APPS[id];
  try {
    const [repoRes, relRes] = await Promise.all([
      fetch(`https://api.github.com/repos/${def.repoSlug}`),
      fetch(`https://api.github.com/repos/${def.repoSlug}/releases/latest`),
    ]);

    if (!repoRes.ok || !relRes.ok) {
      return def.fallbackRelease;
    }

    const repoJson = await repoRes.json();
    const relJson = await relRes.json();

    const rawAssets: Array<{ name: string; size: number; browser_download_url: string }> =
      Array.isArray(relJson.assets) ? relJson.assets : [];

    const apkAssets: ReleaseAsset[] = sortAssets(
      rawAssets
        .filter((a) => a.name.endsWith('.apk'))
        .map((a) => {
          const { arch, recommended } = parseArch(a.name);
          return {
            name: a.name,
            arch,
            recommended,
            sizeBytes: a.size,
            url: a.browser_download_url,
          };
        }),
    );

    return {
      tagName: relJson.tag_name || def.fallbackRelease.tagName,
      releaseUrl: relJson.html_url || def.fallbackRelease.releaseUrl,
      publishedAt: relJson.published_at || def.fallbackRelease.publishedAt,
      stars: typeof repoJson.stargazers_count === 'number' ? repoJson.stargazers_count : def.fallbackRelease.stars,
      assets: apkAssets.length > 0 ? apkAssets : def.fallbackRelease.assets,
    };
  } catch {
    return def.fallbackRelease;
  }
}

export function useGitHubReleases(): LiveState {
  const [releases, setReleases] = useState<Record<AppId, AppReleaseInfo>>({
    prismtube: APPS.prismtube.fallbackRelease,
    music: APPS.music.fallbackRelease,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    try {
      const cached = sessionStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached) as { ts: number; data: Record<AppId, AppReleaseInfo> };
        if (Date.now() - parsed.ts < CACHE_TTL_MS && parsed.data?.prismtube && parsed.data?.music) {
          setReleases(parsed.data);
          setLoading(false);
          return;
        }
      }
    } catch {
      // Ignore storage errors in private browsing
    }

    Promise.all([fetchAppRelease('prismtube'), fetchAppRelease('music')]).then(([pt, ptm]) => {
      if (cancelled) return;
      const next = { prismtube: pt, music: ptm };
      setReleases(next);
      setLoading(false);
      try {
        sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: next }));
      } catch {
        // Ignore storage quota errors
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return { releases, loading };
}
