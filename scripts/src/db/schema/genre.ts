import { pgTable, text } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { genresToMedia } from "./genres-to-media";

export const genre = pgTable("genre", {
  id: text().primaryKey(),
  name: text().notNull(),
});

export const genreRelations = relations(genre, ({ many }) => ({
  genresToMedia: many(genresToMedia),
}));
