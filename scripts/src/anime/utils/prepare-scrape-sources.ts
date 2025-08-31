import { ScrapeSource } from "../../db/types";
import { AniwatchEpisode } from "../api/fetch-aniwatch-episodes/types";

export const prepareScrapeSources = (
  mappings: { id: number }[],
  aniwatchEpisodes: Pick<AniwatchEpisode, "episodeId">[]
) => {
  const sources: ScrapeSource[] = [];

  for (let i = 0; i < mappings.length; i++) {
    const mappingId = mappings[i].id;

    const aniwatchEpisode = aniwatchEpisodes[i];

    const scrapeSource = {
      mappingId,
      url: `https://aniwatchtv.to/watch/${aniwatchEpisode.episodeId}`,
    } as const;

    sources.push(scrapeSource);
  }

  return sources;
};
