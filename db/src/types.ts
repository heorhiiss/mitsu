import { InferSelectModel } from 'drizzle-orm';
import * as schema from '../schema';

export type Media = InferSelectModel<typeof schema.media>;
export type Mapping = InferSelectModel<typeof schema.mapping>;
export type Episode = InferSelectModel<typeof schema.episode>;
export type Title = InferSelectModel<typeof schema.title>;
export type EpisodeMapping = InferSelectModel<typeof schema.episodeMapping>;
export type Genre = InferSelectModel<typeof schema.genre>;
export type GenresToMedia = InferSelectModel<typeof schema.genresToMedia>;
export type ScrapeSource = InferSelectModel<typeof schema.scrapeSource>;
export type TorrentSource = InferSelectModel<typeof schema.torrentSource>;

export type Schema = typeof schema;

export type Provider = (typeof schema.provider.enumValues)[number];
