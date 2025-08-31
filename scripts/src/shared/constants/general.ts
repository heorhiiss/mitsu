export const ANIWATCH_ID = "ANIWATCH";
export const YTS_ID = "YTS";
export const TMDB_ID = "TMDB";
export const IMDB_ID = "IMDB";
export const ANILIST_ID = "ANILIST";
export const MAL_ID = "MAL";

export const idToProviderIdMap = {
  anilistId: ANILIST_ID,
  malId: MAL_ID,
  imdbId: IMDB_ID,
  tmdbId: TMDB_ID,
  aniwatchId: ANIWATCH_ID,
  ytsId: YTS_ID,
};

export const ANIME_TYPE = "ANIME";
export const MOVIE_TYPE = "MOVIE";

export const MEDIA_TYPES = [ANIME_TYPE, MOVIE_TYPE] as const;

export const TORRENT = "TORRENT";

export const LOG_STATUSES = {
  ERROR: "ERROR",
  SUCCESS: "SUCCESS",
  INFO: "INFO",
  START: "START",
  START_BATCH: "START BATCH",
  END_BATCH: "END BATCH",
  NOT_FOUND: "NOT FOUND",
  EXISTS: "EXISTS",
} as const;

export const TV_FORMAT = "TV";
export const MOVIE_FORMAT = "MOVIE";
