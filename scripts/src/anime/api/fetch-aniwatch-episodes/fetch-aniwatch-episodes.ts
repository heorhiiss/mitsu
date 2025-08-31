import axios from "axios";
import { EpisodeApiResponse } from "./types";
import { retryFnWrapper } from "../../../shared/utils/retry-fn-wrapper";

export const fetchAniwatchEpisodes = retryFnWrapper(async (aniwatchId: string) => {
  const { data } = await axios.get<EpisodeApiResponse>(
    `http://localhost:4000/api/v2/hianime/anime/${aniwatchId}/episodes`
  );

  return data.data.episodes;
});
