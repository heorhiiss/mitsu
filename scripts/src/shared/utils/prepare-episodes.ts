import { Episode } from "../../db/types";

export const prepareEpisodes = (
  rawEpisodes: Omit<Episode, "id" | "mediaId">[],
  mediaId: number
): Omit<Episode, "id">[] => {
  const episodes = rawEpisodes.map((item, index) => ({
    ...item,
    mediaId,
  }));

  return episodes;
};
