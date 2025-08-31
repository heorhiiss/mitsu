import { episode } from 'schema';
import db from '../../index';
import { and, eq } from 'drizzle-orm';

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

const EpisodeService = {
  async selectById(id: number) {
    const data = db.select().from(episode).where(eq(episode.id, id));

    return data[0] ?? null;
  },

  async selectByMediaIdAndNumber({ mediaId, episodeNumber }: SelectByMediaIdAndNumberParams) {
    const data = await db
      .select()
      .from(episode)
      .where(and(eq(episode.mediaId, mediaId), eq(episode.number, episodeNumber)));

    return data[0] ?? null;
  },
};

export default EpisodeService;
