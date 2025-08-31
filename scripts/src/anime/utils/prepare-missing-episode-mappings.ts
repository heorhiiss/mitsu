import { EpisodeMapping } from "../../db/types";
import { ANIWATCH_ID } from "../../shared/constants/general";
import { selectEpisodesWithMappings } from "../../shared/services/queries";
import { fetchAniwatchEpisodes } from "../api/fetch-aniwatch-episodes/fetch-aniwatch-episodes";

export const prepareMissingEpisodeMappings = async (mediaId: number, aniwatchId: string) => {
  const mappings = await selectEpisodesWithMappings(mediaId, ANIWATCH_ID);

  const aniwatchEpisodes = await fetchAniwatchEpisodes(aniwatchId);

  const preparedEpisodeMappings: Omit<EpisodeMapping, "id">[] = [];

  for (let episode of mappings) {
    const aniwatchMapping = episode.mappings[0];

    if (!aniwatchMapping) {
      const aniwatchEpisode = aniwatchEpisodes.find((item) => item.number === episode.number);

      if (!aniwatchEpisode) continue;

      const aniwatchId = new URLSearchParams(aniwatchEpisode.episodeId.split("?")[1]).get("ep");

      const episodeMapping = {
        episodeId: episode.id,
        providerId: ANIWATCH_ID,
        type: "SCRAPE",
        providerEpisodeId: aniwatchId,
      } as const;

      preparedEpisodeMappings.push(episodeMapping);
    }
  }

  return preparedEpisodeMappings;
};
