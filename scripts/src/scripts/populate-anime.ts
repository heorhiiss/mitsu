import Logger from "../shared/utils/logger";

import mapping from "../../mapping.json";
import { processAnime } from "../anime/process-anime/process-anime";
import { ANIME_TYPE } from "../shared/constants/general";

const populateAnime = async () => {
  Logger.greetBatch({ type: ANIME_TYPE, count: mapping.length });

  for (let animeMap of mapping) {
    if (animeMap.anilistId) await processAnime(animeMap.anilistId);
  }

  Logger.finishBatch({ type: ANIME_TYPE, count: mapping.length });
};

populateAnime();
