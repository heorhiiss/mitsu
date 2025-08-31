import { integer, pgTable, text, primaryKey } from "drizzle-orm/pg-core";
import { media } from "./media";
import { relations } from "drizzle-orm";
import { generalProvider } from "./enums";

export const mapping = pgTable(
  "mapping",
  {
    mediaId: integer()
      .notNull()
      .references(() => media.id),
    providerId: generalProvider().notNull(),
    providerMediaId: text().notNull(),
    providerMediaUrl: text(),
  },
  (table) => [primaryKey({ columns: [table.mediaId, table.providerId] })]
);

export const mappingRelations = relations(mapping, ({ one }) => ({
  media: one(media, {
    fields: [mapping.mediaId],
    references: [media.id],
  }),
}));
