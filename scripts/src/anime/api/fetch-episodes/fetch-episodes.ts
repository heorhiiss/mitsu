import axios from "axios";
import { AnimeEpisodesResponse, AnimeEpisode } from "./types";
import { retryFnWrapper } from "../../../shared/utils/retry-fn-wrapper";

export const fetchEpisodes = retryFnWrapper(async (malId: number | string) => {
  let { data: response } = await axios.get<AnimeEpisodesResponse>(
    `https://api.jikan.moe/v4/anime/${malId}/episodes?page=1`
  );

  let episodes: AnimeEpisode[] = response.data;

  let page = 2;

  while (response.pagination.has_next_page) {
    await new Promise((res) => setTimeout(res, 5000));
    const { data } = await axios.get<AnimeEpisodesResponse>(
      `https://api.jikan.moe/v4/anime/${malId}/episodes?page=${page}`
    );

    episodes = [...episodes, ...data.data];

    response = data;

    page++;
  }

  return episodes;
});
