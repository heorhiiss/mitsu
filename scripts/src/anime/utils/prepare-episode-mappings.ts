import { EpisodeMapping } from "../../db/types";
import { ANIWATCH_ID } from "../../shared/constants/general";
import { AniwatchEpisode } from "../api/fetch-aniwatch-episodes/types";

export const prepareEpisodesMappings = (dbEpisodes: { id: number }[], aniwatchEpisodes: AniwatchEpisode[]) => {
  const mappings: Omit<EpisodeMapping, "id">[] = [];

  for (let i = 0; i < dbEpisodes.length; i++) {
    const episodeDbId = dbEpisodes[i].id;

    const aniwatchEpisode = aniwatchEpisodes[i];

    const aniwatchId = new URLSearchParams(aniwatchEpisode.episodeId.split("?")[1]).get("ep");

    const epMapping = {
      episodeId: episodeDbId,
      providerId: ANIWATCH_ID,
      type: "SCRAPE",
      providerEpisodeId: aniwatchId,
    } as const;

    mappings.push(epMapping);
  }

  return mappings;
};
