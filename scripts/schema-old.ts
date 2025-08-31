import { ilike, relations } from "drizzle-orm";
import {
  integer,
  pgTable,
  boolean,
  text,
  decimal,
  serial,
  pgEnum,
  timestamp,
  primaryKey,
  bigint,
} from "drizzle-orm/pg-core";

const typeEnum = pgEnum("type", ["MOVIE", "ANIME", "SERIES"]);
const formatEnum = pgEnum("format", ["MOVIE", "TV"]);
const statusEnum = pgEnum("status", ["ONGOING", "FINISHED"]);
const sourceType = pgEnum("source_type", ["TORRENT", "SCRAPE"]);
const provider = pgEnum("provider", ["ANIWATCH", "YTS"]);

const media = pgTable("media", {
  id: serial().primaryKey(),
  type: typeEnum().notNull(),
  format: formatEnum().notNull(),
  title: text().notNull(),
  description: text().notNull(),
  year: integer().notNull(),
  episodesCount: integer().notNull(),
  background: text(),
  slug: text(),
  score: decimal(),
  rating: text(),
  runtime: integer(),
  popularity: integer(),
  ytTrailerId: text(),
  language: text(),
  banner: text(),
  smallPoster: text(),
  mediumPoster: text(),
  largePoster: text(),
  airing: boolean(), // TV specific field
  status: statusEnum(), // TV specific field
  airedFrom: timestamp(), // TV specific field
  airedTo: timestamp(), // TV specific field
  season: text(), // TV specific field
});

const title = pgTable(
  "title",
  {
    mediaId: integer()
      .notNull()
      .references(() => media.id),
    title: text().notNull(),
    language: text().notNull(),
  },
  (table) => [primaryKey({ columns: [table.mediaId, table.language] })]
);

const episode = pgTable(
  "episode",
  {
    mediaId: integer()
      .notNull()
      .references(() => media.id),
    title: text().notNull(),
    number: integer().notNull(),
    releasedAt: timestamp(),
    score: decimal(),
    filler: boolean(), // TV specific field
    recap: boolean(), // TV specific field
  },
  (table) => [primaryKey({ columns: [table.mediaId, table.number] })]
);

const mapping = pgTable(
  "mapping",
  {
    mediaId: integer()
      .notNull()
      .references(() => media.id),
    providerId: text().notNull(),
    providerMediaId: text().notNull(),
    providerMediaUrl: text(),
  },
  (table) => [primaryKey({ columns: [table.mediaId, table.providerId] })]
);

const episodeMapping = pgTable(
  "episode_mapping",
  {
    mediaId: integer()
      .notNull()
      .references(() => media.id),
    episodeId: text().notNull(),
    providerId: provider().notNull(),
    type: sourceType().notNull(),
  },
  (table) => [primaryKey({ columns: [table.mediaId, table.providerId, table.episodeId] })]
);

const torrentSource = pgTable("torrent_source", {
  id: serial().primaryKey(),
  mappingId: text().notNull(),
  torrentHash: text().unique().notNull(),
  quality: text().notNull(),
  type: text().notNull(),
  videoCodec: text().notNull(),
  bitDepth: text().notNull(),
  audioChannels: text().notNull(),
  size: text().notNull(),
  sizeBytes: bigint({ mode: "number" }).notNull(),
});

const scrapeSource = pgTable("scrape_source", {
  id: serial().primaryKey(),
  mappingId: text().notNull(),
  url: text().unique().notNull(),
});

const genre = pgTable("genre", {
  id: text().primaryKey(),
  name: text().notNull(),
});

const genresToMedia = pgTable(
  "genres_to_media",
  {
    genreId: text()
      .notNull()
      .references(() => genre.id),
    mediaId: integer()
      .notNull()
      .references(() => media.id),
  },
  (table) => [primaryKey({ columns: [table.mediaId, table.genreId] })]
);

const mediaRelations = relations(media, ({ many }) => ({
  genres: many(genresToMedia),
  episodes: many(episode),
  mappings: many(mapping),
  episodesMappings: many(episodeMapping),
  titles: many(title),
}));

const titleRelations = relations(title, ({ one }) => ({
  media: one(media),
}));

const episodeRelations = relations(episode, ({ many, one }) => ({
  media: one(media),
  mappings: many(episodeMapping),
}));

const episodeMappingRelations = relations(episodeMapping, ({ one }) => ({
  media: one(media),
  episode: one(episode),
  torrentSource: one(torrentSource),
  scrapeSource: one(scrapeSource),
}));

const torrentSourceRelations = relations(torrentSource, ({ one }) => ({
  episodeMapping: one(episodeMapping),
}));

const scrapeSourceRelations = relations(scrapeSource, ({ one }) => ({
  episodeMapping: one(episodeMapping),
}));

const genreRelations = relations(genre, ({ many }) => ({
  genresToMedia: many(genresToMedia),
}));

const genresToMediaRelations = relations(genresToMedia, ({ one }) => ({
  genre: one(genre, {
    fields: [genresToMedia.genreId],
    references: [genre.id],
  }),
  movie: one(media, {
    fields: [genresToMedia.mediaId],
    references: [media.id],
  }),
}));
