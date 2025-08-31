import { eq } from 'drizzle-orm';
import { scrapeSource } from 'schema';
import db from '../../index';

const ScrapeSourceService = {
  async selectByMapping(mappingId: number) {
    const data = await db.select().from(scrapeSource).where(eq(scrapeSource.mappingId, mappingId));

    data[0] ?? null;
  },
};

export default ScrapeSourceService;
