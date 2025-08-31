import { eq } from 'drizzle-orm';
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
} from '../../db/schema';
import {
  Episode,
  EpisodeMapping,
  Genre,
  GenresToMedia,
  Mapping,
  Media,
  ScrapeSource,
  Title,
  TorrentSource,
} from '../../db/types';
import { getGenresIds } from './queries';
import { transactionWrapper } from '../utils/transaction-wrapper';
import { OptionalArray } from '../types/general';

export const insertMedia = transactionWrapper(async (data: Omit<Media, 'id' | 'hidden'>, db) => {
  const result = await db.insert(media).values(data).returning({ id: media.id });

  return result[0].id;
});

export const insertGenres = transactionWrapper(async (genres: Genre[], db) => {
  const dbGenres = await getGenresIds();

  const filteredGenres = genres.filter((item) => !dbGenres.includes(item.id));

  if (!filteredGenres.length) return;

  await db.insert(genre).values(filteredGenres);
});

export const associateGenres = transactionWrapper(async (data: GenresToMedia[], db) => {
  await db.insert(genresToMedia).values(data);
});

export const insertEpisodes = transactionWrapper(async (episodes: Omit<Episode, 'id'>[], db) => {
  return await db.insert(episode).values(episodes).returning({ id: episode.id });
});

export const insertTitles = transactionWrapper(async (titles: Title[], db) => {
  await db.insert(title).values(titles);
});

export const insertEpisodeMappings = transactionWrapper(
  async (mappings: OptionalArray<Omit<EpisodeMapping, 'id'>>, db) => {
    const values = Array.isArray(mappings) ? mappings : [mappings];

    return db.insert(episodeMapping).values(values).returning({ id: episodeMapping.id });
  },
);

export const insertScrapeSources = transactionWrapper(async (sources: ScrapeSource[], db) => {
  await db.insert(scrapeSource).values(sources);
});

export const insertMappings = transactionWrapper(async (mappings: Mapping[], db) => {
  await db.insert(mapping).values(mappings);
});

export const hideMedia = transactionWrapper(async (mediaId: number, db) => {
  await db.update(media).set({ hidden: true }).where(eq(media.id, mediaId));
});

export const updateMedia = transactionWrapper(async (data: Partial<Media> & { mediaId: number }, db) => {
  const result = await db
    .update(media)
    .set(data)
    .where(eq(media.id, data.mediaId))
    .returning({ id: episodeMapping.id });

  return result[0].id;
});

export const insertTorrentSources = transactionWrapper(async (sources: TorrentSource[], db) => {
  await db.insert(torrentSource).values(sources);
});
