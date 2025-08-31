import { InferSelectModel } from "drizzle-orm";
import {
  episode,
  episodeMapping,
  genre,
  genresToMedia,
  mapping,
  media,
  scrapeSource,
  title,
  torrentSource,
} from "./schema";

export type Media = InferSelectModel<typeof media>;
export type Mapping = InferSelectModel<typeof mapping>;
export type Episode = InferSelectModel<typeof episode>;
export type Title = InferSelectModel<typeof title>;
export type EpisodeMapping = InferSelectModel<typeof episodeMapping>;
export type Genre = InferSelectModel<typeof genre>;
export type GenresToMedia = InferSelectModel<typeof genresToMedia>;
export type ScrapeSource = InferSelectModel<typeof scrapeSource>;
export type TorrentSource = InferSelectModel<typeof torrentSource>;
