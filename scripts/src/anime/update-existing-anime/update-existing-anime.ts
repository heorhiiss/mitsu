import { prepareAnime } from "../utils/prepare-anime";
import { fetchAnilistAnime } from "../api/fetch-anilist-anime/fetch-anilist-anime";
import {
  insertEpisodeMappings,
  insertEpisodes,
  insertScrapeSources,
  hideMedia,
  updateMedia,
} from "../../shared/services/mutations";
import { prepareScrapeSources } from "../utils/prepare-scrape-sources";
import { getIdMappings } from "../../shared/utils/get-id-mappings";
import Logger from "../../shared/utils/logger";
import { transaction } from "../../shared/services/transaction";
import { prepareEpisodes } from "../../shared/utils/prepare-episodes";
import { prepareSlug } from "../utils/prepare-slug";
import { ANIME_TYPE } from "../../shared/constants/general";
import { selectEpisodes, selectMedia } from "../../shared/services/queries";
import { getAnimeEpisodes } from "../utils/get-anime-episodes";
import { prepareMissingEpisodeMappings } from "../utils/prepare-missing-episode-mappings";

export async function updateExistingAnime(anilistId: number, mediaId: number) {
  await transaction(async (tx) => {
    const [data, media] = await Promise.all([fetchAnilistAnime(anilistId), selectMedia(mediaId)]);

    const malId = data.idMal;

    const rawMappings = getIdMappings({ anilistId: data.id, malId: malId });

    const aniwatchId = rawMappings.aniwatchId;

    const preparedAnime = prepareAnime({ ...data, slug: prepareSlug(aniwatchId) });

    if (media.type === ANIME_TYPE) await updateMedia({ ...preparedAnime, mediaId }, tx);

    if (!aniwatchId) {
      await hideMedia(mediaId, tx);
      Logger.logUpdateSuccess({ mediaId, type: ANIME_TYPE });
      return;
    }

    const [dbEpisodes, availableEpisodes] = await Promise.all([
      selectEpisodes(mediaId),
      getAnimeEpisodes({ ...preparedAnime, malId: malId }),
    ]);

    if (availableEpisodes.length !== dbEpisodes.length) {
      const missingEpisodes = availableEpisodes.slice(dbEpisodes.length, availableEpisodes.length);
      await insertEpisodes(prepareEpisodes(missingEpisodes, mediaId), tx);
    }

    const preparedMissingEpisodeMappings = await prepareMissingEpisodeMappings(mediaId, aniwatchId);

    if (preparedMissingEpisodeMappings.length) {
      const dbEpisodeMappings = await insertEpisodeMappings(preparedMissingEpisodeMappings, tx);

      const preparedScrapeSources = prepareScrapeSources(
        dbEpisodeMappings,
        preparedMissingEpisodeMappings.map((item) => ({ episodeId: item.providerEpisodeId! }))
      );

      await insertScrapeSources(preparedScrapeSources, tx);

      if (availableEpisodes.length !== dbEpisodes.length) {
        Logger.logUpdateSuccess({ mediaId, type: ANIME_TYPE, episodeCount: dbEpisodeMappings.length });
      } else {
        Logger.logEpisodesAllExistButSourcesAdded({ mediaId, type: ANIME_TYPE });
      }
    } else {
      Logger.logEpisodesAlreadyExist({ mediaId, type: ANIME_TYPE });
    }
  });
}
