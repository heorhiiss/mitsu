import { integer, pgTable, boolean, text, decimal, serial, timestamp } from "drizzle-orm/pg-core";
import { formatEnum, statusEnum, typeEnum } from "./enums";
import { relations } from "drizzle-orm";
import { genresToMedia } from "./genres-to-media";
import { episode } from "./episode";
import { mapping } from "./mapping";
import { episodeMapping } from "./episode-mapping";
import { title } from "./title";

export const media = pgTable("media", {
  id: serial().primaryKey(),
  type: typeEnum().notNull(),
  format: formatEnum().notNull(),
  title: text().notNull(),
  description: text().notNull(),
  year: integer().notNull(),
  episodesCount: integer().notNull(),
  hidden: boolean().default(false).notNull(),
  background: text(),
  slug: text().unique(),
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

export const mediaRelations = relations(media, ({ many }) => ({
  genresToMedia: many(genresToMedia),
  episodes: many(episode),
  mappings: many(mapping),
  episodesMappings: many(episodeMapping),
  titles: many(title),
}));
