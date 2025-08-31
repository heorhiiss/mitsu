import { pgTable, text, integer, primaryKey } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { episodeMapping } from "./episode-mapping";

export const scrapeSource = pgTable(
  "scrape_source",
  {
    mappingId: integer()
      .notNull()
      .references(() => episodeMapping.id)
      .notNull(),
    url: text().unique().notNull(),
  },
  (table) => [primaryKey({ columns: [table.mappingId, table.url] })]
);

export const scrapeSourceRelations = relations(scrapeSource, ({ one }) => ({
  episodeMapping: one(episodeMapping, {
    fields: [scrapeSource.mappingId],
    references: [episodeMapping.id],
  }),
}));
