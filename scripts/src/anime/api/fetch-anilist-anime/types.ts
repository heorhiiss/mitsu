export interface AniListResponse {
  Media: AniListMedia;
}

export interface AniListMedia {
  id: number;
  idMal: number;
  title: AniListTitle;
  type: string;
  format: Format;
  status: string;
  description: string;
  startDate: AniListDate;
  endDate: AniListDate;
  season: string;
  seasonYear: number;
  episodes: number;
  duration: number;
  countryOfOrigin: string;
  trailer: AniListTrailer;
  coverImage: AniListCoverImage;
  bannerImage: string;
  genres: string[];
  averageScore: number;
  popularity: number;
  isAdult: boolean;
  rankings: AniListRanking[];
  siteUrl: string;
  streamingEpisodes: AnilistStreamingEpisode[];
}

type Format = "TV" | "MOVIE";

interface AniListTitle {
  romaji: string;
  english: string;
  native: string;
  userPreferred: string;
  [key: string]: string;
}

interface AniListDate {
  year: number;
  month: number;
  day: number;
}

interface AniListTrailer {
  id: string;
  site: string;
  thumbnail: string;
}

interface AniListCoverImage {
  extraLarge: string;
  large: string;
  medium: string;
  color: string;
}

interface AniListRanking {
  id: number;
  rank: number;
  type: string;
  format: string;
  year: number | null;
  season: string | null;
  allTime: boolean;
  context: string;
}

export interface AnilistStreamingEpisode {
  title: string;
  thumbnail: string;
  url: string;
  site: string;
}
