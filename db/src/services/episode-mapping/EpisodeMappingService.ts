import { episode, episodeMapping } from 'schema';
import db from '../../index';
import { and, eq } from 'drizzle-orm';

const EpisodeMappingService = {
  async selectById(id: number) {
    const data = await db.select().from(episodeMapping).where(eq(episodeMapping.id, id));

    return data[0] ?? null;
  },

  async selectByEpisodeAndProvider({ episodeId, provider }: { episodeId: number; provider: 'ANIWATCH' | 'YTS' }) {
    const data = await db
      .select()
      .from(episodeMapping)
      .where(and(eq(episodeMapping.id, episodeId), eq(episodeMapping.providerId, provider)));

    return data[0] ?? null;
  },
};

export default EpisodeMappingService;
