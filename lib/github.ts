const RELEASES_API_URL = 'https://api.github.com/repos/Andrejun1/DeNotch-Updates/releases';
export const GITHUB_REPOSITORY_URL = 'https://github.com/Andrejun1/DeNotch-Updates';
export const INSTALLER_ASSET_NAME = 'com.andre.denotch-win-Setup.exe';

export type ReleaseAsset = {
  name: string;
  size: number;
  downloadUrl: string;
  downloadCount: number;
};

export type Release = {
  id: number;
  tagName: string;
  name: string;
  body: string;
  publishedAt: string;
  htmlUrl: string;
  assets: ReleaseAsset[];
};

export type ReleaseData = {
  releases: Release[];
  error: string | null;
};

type JsonRecord = Record<string, unknown>;

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === 'object' && value !== null;
}

function readString(record: JsonRecord, key: string): string | null {
  const value = record[key];
  return typeof value === 'string' ? value : null;
}

function readNumber(record: JsonRecord, key: string): number | null {
  const value = record[key];
  return typeof value === 'number' ? value : null;
}

function normalizeAsset(value: unknown): ReleaseAsset | null {
  if (!isRecord(value)) return null;

  const name = readString(value, 'name');
  const downloadUrl = readString(value, 'browser_download_url');
  const size = readNumber(value, 'size');

  if (!name || !downloadUrl || size === null) return null;

  return { name, size, downloadUrl, downloadCount: readNumber(value, 'download_count') ?? 0 };
}

function normalizeRelease(value: unknown): Release | null {
  if (!isRecord(value)) return null;

  const id = readNumber(value, 'id');
  const tagName = readString(value, 'tag_name');
  const name = readString(value, 'name');
  const publishedAt = readString(value, 'published_at');
  const htmlUrl = readString(value, 'html_url');
  const body = readString(value, 'body') ?? '';
  const rawAssets = Array.isArray(value.assets) ? value.assets : [];
  const assets = rawAssets.map(normalizeAsset).filter((asset): asset is ReleaseAsset => asset !== null);

  if (id === null || !tagName || !name || !publishedAt || !htmlUrl) return null;

  return { id, tagName, name, body, publishedAt, htmlUrl, assets };
}

const CACHE_TTL_MS = 60_000;
let cached: { data: ReleaseData; expiresAt: number } | null = null;

export async function getReleaseData(): Promise<ReleaseData> {
  if (cached && Date.now() < cached.expiresAt) return cached.data;

  try {
    const response = await fetch(`${RELEASES_API_URL}?per_page=100`, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'DeNotch-website',
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      return { releases: [], error: 'GitHub could not provide the release feed right now.' };
    }

    const payload: unknown = await response.json();
    if (!Array.isArray(payload)) {
      return { releases: [], error: 'The release feed returned an unexpected response.' };
    }

    const releases = payload
      .filter((release) => isRecord(release) && release.draft !== true && release.prerelease !== true)
      .map(normalizeRelease)
      .filter((release): release is Release => release !== null)
      .sort((first, second) => new Date(second.publishedAt).getTime() - new Date(first.publishedAt).getTime());

    const data: ReleaseData = { releases, error: null };
    cached = { data, expiresAt: Date.now() + CACHE_TTL_MS };
    return data;
  } catch {
    return { releases: [], error: 'GitHub is temporarily unavailable. Please try again shortly.' };
  }
}

export function getInstallerAsset(release: Release | null): ReleaseAsset | null {
  return release?.assets.find((asset) => asset.name === INSTALLER_ASSET_NAME) ?? null;
}

export function getTotalDownloads(releases: Release[]): number {
  return releases.reduce((total, release) => total + (getInstallerAsset(release)?.downloadCount ?? 0), 0);
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function formatReleaseDate(date: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(date));
}
