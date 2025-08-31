import { integer, pgTable, text, primaryKey } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { media } from "./media";
import { genre } from "./genre";

export const genresToMedia = pgTable(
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

export const genresToMediaRelations = relations(genresToMedia, ({ one }) => ({
  genre: one(genre, {
    fields: [genresToMedia.genreId],
    references: [genre.id],
  }),
  movie: one(media, {
    fields: [genresToMedia.mediaId],
    references: [media.id],
  }),
}));
