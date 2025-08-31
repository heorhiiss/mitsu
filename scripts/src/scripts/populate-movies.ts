import Logger from "../shared/utils/logger";

import mapping from "../../mapping.json";
import { MOVIE_TYPE } from "../shared/constants/general";
import { processMovie } from "../movies/process-movie/process-movie";

const populateMovies = async () => {
  Logger.greetBatch({ type: MOVIE_TYPE, count: mapping.length });

  for (let movieMap of mapping) {
    if (movieMap.ytsId) await processMovie(movieMap.ytsId);
  }

  Logger.finishBatch({ type: MOVIE_TYPE, count: mapping.length });
};

populateMovies();
