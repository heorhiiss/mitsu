import { pgEnum } from "drizzle-orm/pg-core";

export const typeEnum = pgEnum("type", ["MOVIE", "ANIME", "SERIES"]);
export const formatEnum = pgEnum("format", ["MOVIE", "TV"]);
export const statusEnum = pgEnum("status", ["ONGOING", "FINISHED"]);
export const sourceType = pgEnum("source_type", ["TORRENT", "SCRAPE"]);
export const provider = pgEnum("provider", ["ANIWATCH", "YTS"]);
export const generalProvider = pgEnum("general_provider", ["ANIWATCH", "YTS", "IMDB", "TMDB", "ANILIST", "MAL"]);
