import { integer, pgTable, boolean, text, decimal, serial, timestamp, primaryKey } from "drizzle-orm/pg-core";
import { formatEnum, statusEnum, typeEnum } from "./enums";
import { relations } from "drizzle-orm";
import { media } from "./media";

export const title = pgTable(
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

export const titleRelations = relations(title, ({ one }) => ({
  media: one(media, {
    fields: [title.mediaId],
    references: [media.id],
  }),
}));
