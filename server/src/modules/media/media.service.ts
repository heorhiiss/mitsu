import { Inject, Injectable } from '@nestjs/common';
import { DrizzleAsyncProvider } from '../drizzle/drizzle.provider';
import { PAGE_SIZE } from 'src/shared/consts';
import { schema, NodePgDatabase, eq, ilike, inArray, and, asc } from '@mitsu/db';
import { episode } from '@mitsu/db/dist/schema';

interface GetMediaParams {
  query?: string;
  type?: 'MOVIE' | 'ANIME';
  limit?: number;
  offset?: number;
  ids?: number[];
}

@Injectable()
export class MediaService {
  constructor(
    @Inject(DrizzleAsyncProvider)
    private db: NodePgDatabase<typeof schema>,
  ) {}

  async getMediaData(mediaId: number) {
    return this._selectMediaById(mediaId);
  }

  async getMedia({ query, type, limit = PAGE_SIZE, offset = 0, ids }: GetMediaParams) {
    const formatCondition = type ? eq(schema.media.type, type) : undefined;
    const queryCondition = query ? ilike(schema.media.title, `%${query}%`) : undefined;
    const idCondition = ids ? inArray(schema.media.id, ids) : undefined;

    return this.db
      .select()
      .from(schema.media)
      .where(and(formatCondition, queryCondition, idCondition))
      .orderBy(asc(schema.media.title))
      .offset(offset)
      .limit(limit);
  }

  async getEpisodes(mediaId: number) {
    return this.db.select().from(episode).where(eq(episode.mediaId, mediaId));
  }

  private async _selectMediaById(mediaId: number) {
    const data = await this.db.select().from(schema.media).where(eq(schema.media.id, mediaId));

    return data[0] ?? null;
  }
}
