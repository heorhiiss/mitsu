import { pgTable, text, bigint, integer, primaryKey } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { episodeMapping } from "./episode-mapping";

export const torrentSource = pgTable(
  "torrent_source",
  {
    mappingId: integer()
      .notNull()
      .references(() => episodeMapping.id),
    torrentHash: text().unique().notNull(),
    quality: text().notNull(),
    type: text().notNull(),
    videoCodec: text().notNull(),
    bitDepth: text().notNull(),
    audioChannels: text().notNull(),
    size: text().notNull(),
    sizeBytes: bigint({ mode: "number" }).notNull(),
  },
  (table) => [primaryKey({ columns: [table.mappingId, table.quality] })]
);

export const torrentSourceRelations = relations(torrentSource, ({ one }) => ({
  episodeMapping: one(episodeMapping, {
    fields: [torrentSource.mappingId],
    references: [episodeMapping.id],
  }),
}));
