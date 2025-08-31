import { MOVIE_TYPE } from "../../shared/constants/general";
import { MediaFormat } from "../../shared/types/general";
import { generateMovieEpisode } from "../../shared/utils/generateMovieEpisode";
import { getEpisodes } from "./get-episodes";

interface Options {
  title: string;
  format: MediaFormat;
  malId: number | string;
}

export const getAnimeEpisodes = (data: Options) => {
  return data.format === MOVIE_TYPE ? generateMovieEpisode(data.title) : getEpisodes(data.malId);
};
