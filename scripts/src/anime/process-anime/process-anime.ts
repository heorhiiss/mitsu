import Logger from "../../shared/utils/logger";
import { retry } from "../../shared/utils/retry";
import { ANILIST_ID, ANIME_TYPE } from "../../shared/constants/general";
import { selectMapping } from "../../shared/services/queries";
import { populateNewAnime } from "../populate-new-anime/populate-new-anime";
import { updateExistingAnime } from "../update-existing-anime/update-existing-anime";

export const processAnime = async (anilistId: number) => {
  const retryFn = async () => {
    const mapping = await selectMapping(ANILIST_ID, anilistId);

    if (mapping) {
      await updateExistingAnime(anilistId, mapping.mediaId);
    } else {
      await populateNewAnime(anilistId);
    }
  };

  await retry(retryFn, (error) =>
    Logger.logError({ type: ANIME_TYPE, externalId: anilistId, providerId: ANILIST_ID, error })
  );
};
