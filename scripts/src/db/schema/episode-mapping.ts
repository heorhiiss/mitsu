import { integer, serial, pgTable, primaryKey, text } from "drizzle-orm/pg-core";
import { provider, sourceType } from "./enums";
import { relations } from "drizzle-orm";
import { scrapeSource } from "./scrape-source";
import { episode } from "./episode";
import { torrentSource } from "./torrent-source";

export const episodeMapping = pgTable("episode_mapping", {
  id: serial().primaryKey(),
  episodeId: integer()
    .notNull()
    .references(() => episode.id),
  providerEpisodeId: text(),
  providerId: provider().notNull(),
  type: sourceType().notNull(),
});

export const episodeMappingRelations = relations(episodeMapping, ({ one, many }) => ({
  episode: one(episode, {
    fields: [episodeMapping.episodeId],
    references: [episode.id],
  }),
  torrentSource: many(torrentSource),
  scrapeSource: many(scrapeSource),
}));
