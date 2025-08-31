import { MOVIE_TYPE, YTS_ID } from "../../shared/constants/general";
import { selectMapping } from "../../shared/services/queries";
import Logger from "../../shared/utils/logger";
import { retry } from "../../shared/utils/retry";
import { populateNewMovie } from "../populate-new-movie/populate-new-movie";
import { updateExistingMovie } from "../update-existing-movie/update-existing-movie";

export const processMovie = async (ytsId: number) => {
  const retryFn = async () => {
    const mapping = await selectMapping(YTS_ID, ytsId);

    if (mapping) {
      await updateExistingMovie(ytsId, mapping.mediaId);
    } else {
      await populateNewMovie(ytsId);
    }
  };

  await retry(retryFn, (e) => Logger.logError({ type: MOVIE_TYPE, externalId: ytsId, error: e, providerId: YTS_ID }));
};
