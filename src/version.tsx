import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Lang } from './i18n';

export type DownloadEntry = {
  abi: string;
  label: string;
  file: string;
  sizeBytes: number;
  sha256: string;
};

export type ChangelogEntry = {
  date: string;
  build?: string;
  items: Record<Lang, string[]>;
};

export type VersionInfo = {
  appName: string;
  version: string;
  versionCode: number;
  releaseDate: string;
  lastUpdated?: string;
  minAndroid: string;
  mandatory: boolean;
  releaseNotes: string[];
  changelog?: ChangelogEntry[];
  downloads: DownloadEntry[];
};

type VersionState = {
  data: VersionInfo | null;
  status: 'loading' | 'ready' | 'error';
  published: boolean;
  getEntry: (abi: string) => DownloadEntry | undefined;
};

const VersionContext = createContext<VersionState | null>(null);

export function isEntryAvailable(entry: DownloadEntry | undefined): boolean {
  return Boolean(entry && entry.sizeBytes > 0 && entry.sha256.length > 0);
}

export function fileUrl(file: string): string {
  try {
    return new URL(file, document.baseURI).href;
  } catch {
    return file;
  }
}

export function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return '—';
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

export function formatDate(value: string, lang: Lang): string {
  if (!value) return '—';
  const date = new Date(`${value}T00:00:00+07:00`);
  if (Number.isNaN(date.getTime())) return '—';
  const locale = lang === 'th' ? 'th-TH' : lang === 'ms' ? 'ms-MY' : 'en-GB';
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Bangkok',
  }).format(date);
}

export function VersionProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<VersionInfo | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}downloads/version.json`, {
          cache: 'no-store',
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`version.json returned ${response.status}`);
        const json = (await response.json()) as VersionInfo;
        if (!json || !Array.isArray(json.downloads)) throw new Error('version.json is malformed');
        setData(json);
        setStatus('ready');
      } catch (error) {
        if ((error as Error).name === 'AbortError') return;
        setStatus('error');
      }
    }

    void load();
    return () => controller.abort();
  }, []);

  const value = useMemo<VersionState>(() => {
    const getEntry = (abi: string) => data?.downloads.find((item) => item.abi === abi);
    return {
      data,
      status,
      published: Boolean(data?.downloads.some((item) => isEntryAvailable(item))),
      getEntry,
    };
  }, [data, status]);

  return <VersionContext.Provider value={value}>{children}</VersionContext.Provider>;
}

export function useVersion(): VersionState {
  const value = useContext(VersionContext);
  if (!value) throw new Error('useVersion must be used inside VersionProvider');
  return value;
}
