import { Movie } from "../api/fetch-movie/types";

export const prepareMovie = (movieData: Movie) => {
  const preparedMovie = {
    type: "MOVIE" as const,
    format: "MOVIE" as const,
    title: movieData.title,
    description: movieData.description_full,
    year: movieData.year,
    episodesCount: 1,
    background: null,
    slug: movieData.slug,
    score: movieData.rating.toString(),
    rating: null,
    runtime: movieData.runtime,
    popularity: null,
    ytTrailerId: movieData.yt_trailer_code,
    language: movieData.language,
    banner: movieData.background_image,
    smallPoster: movieData.small_cover_image,
    mediumPoster: movieData.medium_cover_image,
    largePoster: movieData.large_cover_image,
    airing: null,
    status: null,
    airedFrom: null,
    airedTo: null,
    season: null,
  };

  return preparedMovie;
};
