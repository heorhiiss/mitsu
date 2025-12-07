export interface StorageItem {
  url: string | null;
  subtitles: Subtitle[] | null;
  downloadProgress: number;
  status: 'LOADING' | 'LOADED' | 'NOT_LOADED';
}

interface Subtitle {
  lang: string;
  url: string;
}
