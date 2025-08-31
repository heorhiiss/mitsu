import { eq } from 'drizzle-orm';
import db from '../../index';
import { torrentSource } from 'schema';

const TorrentSourceService = {
  async selectByMapping(mappingId: number) {
    const data = await db.select().from(torrentSource).where(eq(torrentSource.mappingId, mappingId));

    return data[0] ?? null;
  },
};

export default TorrentSourceService;
