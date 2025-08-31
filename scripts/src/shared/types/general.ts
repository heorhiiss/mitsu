import { PgTransaction } from "drizzle-orm/pg-core";
import {
  ANILIST_ID,
  ANIME_TYPE,
  ANIWATCH_ID,
  IMDB_ID,
  LOG_STATUSES,
  MAL_ID,
  MOVIE_FORMAT,
  MOVIE_TYPE,
  TMDB_ID,
  TORRENT,
  TV_FORMAT,
  YTS_ID,
} from "../constants/general";
import { NodePgQueryResultHKT } from "drizzle-orm/node-postgres";
import { ExtractTablesWithRelations } from "drizzle-orm";

export type ProviderId =
  | typeof ANIWATCH_ID
  | typeof IMDB_ID
  | typeof TMDB_ID
  | typeof YTS_ID
  | typeof MAL_ID
  | typeof ANILIST_ID;

export type AnilistId = number | string;
export type MalId = number | string;
export type TmdbId = number | string;
export type YtsId = number | string;
export type ImdbId = string;
export type AniwatchId = string;

export type MediaId = number;

export interface ProviderIdMap {
  anilistId?: AnilistId;
  malId?: MalId;
  tmdbId?: TmdbId;
  imdbId?: ImdbId;
  ytsId?: YtsId;
  aniwatchId?: AniwatchId;
}

export type IdMap = ProviderIdMap & {
  mediaId: MediaId;
};

export type Transaction = PgTransaction<
  NodePgQueryResultHKT,
  typeof import("d:/projects/scripts/src/db/schema/index"),
  ExtractTablesWithRelations<typeof import("d:/projects/scripts/src/db/schema/index")>
>;

export type MEDIA_TYPE = typeof ANIME_TYPE | typeof MOVIE_TYPE;

export type TORRENT_TYPE = typeof TORRENT;

export interface LogContext {
  id: string | number;
  type: MEDIA_TYPE;
  externalId: string | number;
  mediaId: string | number;
  episodeCount: number;
  error: unknown;
  count: number;
  providerId: string;
  title: string;
}

export type TV_FORMAT = typeof TV_FORMAT;
export type MOVIE_FORMAT = typeof MOVIE_FORMAT;

export type MediaFormat = TV_FORMAT | MOVIE_FORMAT;

export type Format = TV_FORMAT | MOVIE_FORMAT;

export type WatchProviderId = typeof ANIWATCH_ID | typeof YTS_ID;

export type LogStatus = (typeof LOG_STATUSES)[keyof typeof LOG_STATUSES];

export type OptionalArray<T> = T[] | T;
