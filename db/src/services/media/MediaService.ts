import { media } from 'schema';
import db from '../../index';
import { and, asc, eq, ilike, inArray } from 'drizzle-orm';

export interface FindMediaOptions {
  query?: string;
  type?: 'MOVIE' | 'ANIME';
  limit?: number;
  offset?: number;
  ids?: number[];
}

export interface SelectByMediaIdAndNumberParams {
  mediaId: number;
  episodeNumber: number;
}

const PAGE_SIZE = 30;

const MediaService = {
  async selectById(id: number) {
    const data = await db.select().from(media).where(eq(media.id, id));

    return data[0] ?? null;
  },

  async find({ query, type, limit = PAGE_SIZE, offset = 0, ids }: FindMediaOptions) {
    const formatCondition = type ? eq(media.type, type) : undefined;
    const queryCondition = query ? ilike(media.title, `%${query}%`) : undefined;
    const idCondition = ids ? inArray(media.id, ids) : undefined;

    return this.db
      .select()
      .from(media)
      .where(and(formatCondition, queryCondition, idCondition))
      .orderBy(asc(media.title))
      .offset(offset)
      .limit(limit);
  },
};

export default MediaService;
