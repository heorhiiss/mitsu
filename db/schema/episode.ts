import { integer, pgTable, boolean, text, decimal, timestamp, serial } from "drizzle-orm/pg-core";
import { media } from "./media";
import { relations } from "drizzle-orm";
import { episodeMapping } from "./episode-mapping";

export const episode = pgTable("episode", {
  id: serial().primaryKey(),
  mediaId: integer()
    .notNull()
    .references(() => media.id),
  title: text().notNull(),
  number: integer().notNull(),
  releasedAt: timestamp(),
  score: decimal(),
  filler: boolean(), // TV specific field
  recap: boolean(), // TV specific field
});

export const episodeRelations = relations(episode, ({ many, one }) => ({
  media: one(media, {
    fields: [episode.mediaId],
    references: [media.id],
  }),
  mappings: many(episodeMapping),
}));
