import { and, asc, count, eq, inArray } from "drizzle-orm";
import db from "../../db";
import { episode, episodeMapping, genre, genresToMedia, mapping, media, title } from "../../db/schema";
import { ANILIST_ID } from "../constants/general";
import { ProviderId, WatchProviderId } from "../types/general";

export const getGenresIds = async () => {
  const result = await db.select().from(genre);

  return result.map((item) => item.id);
};

export const selectMedia = async (id: number | string) => {
  const result = await db
    .select()
    .from(media)
    .where(eq(media.id, Number(id)));

  return result[0] ?? null;
};

export const isMediaExists = async (id: number | string) => {
  const result = await db
    .select()
    .from(mapping)
    .where(and(eq(mapping.providerMediaId, String(id)), eq(mapping.providerId, ANILIST_ID)));

  return !!result.length;
};

export const selectMapping = async (providerId: ProviderId, providerMediaId: string | number) => {
  const data = await db
    .select()
    .from(mapping)
    .where(and(eq(mapping.providerId, providerId), eq(mapping.providerMediaId, String(providerMediaId))));

  return data[0] ?? null;
};

export const selectMappingByMediaIdAndProviderId = async (mediaId: number, providerId: ProviderId) => {
  const data = await db
    .select()
    .from(mapping)
    .where(and(eq(mapping.mediaId, mediaId), eq(mapping.providerId, providerId)));

  return data[0] ?? null;
};

export const selectMappingsByMediaId = (mediaId: number) => {
  return db
    .select()
    .from(mapping)
    .where(and(eq(mapping.mediaId, mediaId)));
};

export const countEpisodes = async (mediaId: number) => {
  const data = await db.select({ id: count() }).from(episode).where(eq(episode.mediaId, mediaId));

  return data.length;
};

export const selectTitlesByMedia = async (mediaId: number) => {
  const data = await db.select().from(title).where(eq(title.mediaId, mediaId));

  return data;
};

export const selectGenresByMedia = async (mediaId: number) => {
  const data = await db.select().from(genresToMedia).where(eq(genresToMedia.mediaId, mediaId));

  return data;
};

export const selectEpisodeByNumber = async (mediaId: number, episodeNumber: number) => {
  const data = await db
    .select()
    .from(episode)
    .where(and(eq(episode.mediaId, mediaId), eq(episode.number, episodeNumber)));

  return data[0] ?? null;
};

export const selectEpisodeMapping = async (episodeId: number, providerId: WatchProviderId) => {
  const data = await db
    .select()
    .from(episodeMapping)
    .where(and(eq(episodeMapping.providerId, providerId), eq(episodeMapping.episodeId, episodeId)));

  return data[0] ?? null;
};

export const selectEpisodes = async (mediaId: number) => {
  const data = await db
    .select()
    .from(episode)
    .where(and(eq(episode.mediaId, mediaId)));

  return data;
};

export const selectEpisodeMappingsByMediaId = async (mediaId: number, providerId: WatchProviderId) => {
  const episodes = await selectEpisodes(mediaId);

  const data = await db
    .select()
    .from(episodeMapping)
    .where(
      and(
        eq(episodeMapping.providerId, providerId),
        inArray(
          episodeMapping.episodeId,
          episodes.map(({ id }) => id)
        )
      )
    );

  return data;
};

export const selectEpisodesWithMappings = (mediaId: number, providerId: WatchProviderId) => {
  return db.query.episode.findMany({
    where: eq(episode.mediaId, mediaId),
    orderBy: asc(episode.number),
    with: {
      mappings: {
        where: eq(episodeMapping.providerId, providerId),
      },
    },
  });
};
