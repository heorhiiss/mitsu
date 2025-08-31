import * as Types from './src/types';
import * as Drizzle from 'drizzle-orm';
import * as DrizzlePostges from 'drizzle-orm/node-postgres';
import Pg from 'pg';

declare namespace db {
  export const schema: Types.Schema;

  export type Schema = Types.Schema;

  export type Media = Types.Media;
  export type Episode = Types.Episode;
  export type EpisodeMapping = Types.EpisodeMapping;
  export type Mapping = Types.Mapping;
  export type Title = Types.Title;
  export type Genre = Types.Genre;
  export type GenresToMedia = Types.GenresToMedia;
  export type ScrapeSource = Types.ScrapeSource;
  export type TorrentSource = Types.TorrentSource;
  export type NodePgDatabase<T extends Record<string, unknown>> = DrizzlePostges.NodePgDatabase<T>;

  export type Provider = Types.Provider;

  export const eq: typeof Drizzle.eq;
  export const ilike: typeof Drizzle.ilike;
  export const and: typeof Drizzle.and;
  export const inArray: typeof Drizzle.inArray;
  export const asc: typeof Drizzle.asc;
  export const desc: typeof Drizzle.desc;

  export const Pool: typeof Pg.Pool;

  export const drizzle: typeof DrizzlePostges.drizzle;
}

export = db;
