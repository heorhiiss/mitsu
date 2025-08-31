import { insertEpisodeMappings, insertEpisodes, insertScrapeSources } from "../../shared/services/mutations";
import { fetchAniwatchEpisodes } from "../api/fetch-aniwatch-episodes/fetch-aniwatch-episodes";
import { prepareEpisodesMappings } from "../utils/prepare-episode-mappings";
import { prepareScrapeSources } from "../utils/prepare-scrape-sources";
import Logger from "../../shared/utils/logger";
import { transaction } from "../../shared/services/transaction";
import { retry } from "../../shared/utils/retry";
import { prepareEpisodes } from "../../shared/utils/prepare-episodes";
import { getEpisodes } from "../utils/get-episodes";
import { ANIME_TYPE, ANIWATCH_ID, MAL_ID, MOVIE_TYPE } from "../../shared/constants/general";
import { generateMovieEpisode } from "../../shared/utils/generateMovieEpisode";
import { selectMedia, countEpisodes, selectMappingByMediaIdAndProviderId } from "../../shared/services/queries";

export const updateAnimeEpisodes = async (mediaId: number) => {
  const retryFn = async () => {
    const media = await selectMedia(mediaId);

    if (!media || media.type !== ANIME_TYPE) {
      Logger.logMediaNotExists({ type: ANIME_TYPE, id: mediaId });
      return;
    }

    await transaction(async (transaction) => {
      const aniwatchMapping = await selectMappingByMediaIdAndProviderId(mediaId, ANIWATCH_ID);
      const malMapping = await selectMappingByMediaIdAndProviderId(mediaId, MAL_ID);

      const aniwatchId = aniwatchMapping?.providerMediaId;

      if (!aniwatchId || !malMapping) return;

      const episodesCount = await countEpisodes(mediaId);
      const fetchedEpisodes = await getEpisodes(malMapping.providerId);

      if (fetchedEpisodes.length === episodesCount) {
        Logger.logEpisodesAlreadyExist({ type: ANIME_TYPE, mediaId });
        return;
      }

      const episodes =
        media.format === MOVIE_TYPE
          ? generateMovieEpisode(media.title)
          : fetchedEpisodes.slice(episodesCount - 1, fetchedEpisodes.length);

      const [dbEpisodesIds] = await insertEpisodes.call({ transaction }, prepareEpisodes(episodes, mediaId), mediaId);

      const aniwatchEpisodes = await fetchAniwatchEpisodes(aniwatchId);

      const dbEpisodeMappins = await insertEpisodeMappings.call(
        { transaction },
        prepareEpisodesMappings(dbEpisodesIds, aniwatchEpisodes)
      );

      await insertScrapeSources.call({ transaction }, prepareScrapeSources(dbEpisodeMappins, aniwatchEpisodes));

      Logger.logEpisodesSuccess({ type: ANIME_TYPE, episodeCount: episodes.length, mediaId });
    });
  };

  await retry(retryFn, (error) => Logger.logEpisodesError({ type: ANIME_TYPE, error, mediaId }));
};
