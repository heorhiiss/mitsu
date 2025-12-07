export type MediaType = 'ANIME' | 'MOVIE' | 'SERIES';
export type MediaFormat = 'TV' | 'MOVIE';
export type MediaStatus = 'FINISHED' | 'ONGOING';

export type Provider = 'YTS' | 'ANIWATCH';

export interface Media {
  id: number;
  type: MediaType;
  format: MediaFormat;
  title: string;
  description: string;
  year: number;
  episodesCount: number;
  hidden: boolean;
  background: null | string;
  slug: null | string;
  score: string;
  rating: null | string;
  runtime: number;
  popularity: number;
  ytTrailerId: string;
  language: null | string;
  banner: string;
  smallPoster: string;
  mediumPoster: string;
  largePoster: string;
  airing: null | string;
  status: MediaStatus;
  airedFrom: string;
  airedTo: string;
  season: string;
}

export interface MediaWithLoadingInfo extends Media {
  downloadStatus: 'NOT_LOADED' | 'LOADING' | 'LOADED';
  downloadProgress: number;
}

export interface EpisodeSource {
  url: string;
  provider: string;
  subtitles: Subtitle[];
}

export interface Subtitle {
  lang: string;
  url: string;
}

export interface Episode {
  title: string;
  number: number;
  sources: EpisodeSource[];
  loadingPercentage: number | null;
}
