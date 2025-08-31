import axios from "axios";
import { YtsMovieResponse } from "./types";

const URL = "https://yts.mx/api/v2/movie_details.json?with_images=true&with_cast=true";

export const fetchMovie = async (movie_id: number) => {
  const response = await axios<YtsMovieResponse>(URL, { params: { movie_id } });

  return response.data.data.movie;
};
