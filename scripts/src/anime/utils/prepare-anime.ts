import { Media } from "../../db/types";
import { ANIME_TYPE } from "../../shared/constants/general";
import { AniListMedia } from "../api/fetch-anilist-anime/types";
import { dateObjectToTimestamp } from "./date-object-to-timestamp";

export const prepareAnime = (data: AniListMedia & { slug?: string | null }) => {
  const trailer = data.trailer.site === "youtube" ? data.trailer.id : null;
  const status = data.status === "RELEASING" ? "ONGOING" : data.status === "FINISHED" ? "FINISHED" : null;

  const preparedAnime = {
    type: ANIME_TYPE,
    format: data.format,
    title: data.title.userPreferred,
    description: data.description,
    year: data.seasonYear,
    episodesCount: data.episodes,
    background: null,
    slug: null,
    score: (data.averageScore / 10).toString(),
    rating: null,
    runtime: data.duration,
    popularity: data.popularity,
    ytTrailerId: trailer,
    language: null,
    banner: data.bannerImage,
    smallPoster: data.coverImage.medium,
    mediumPoster: data.coverImage.large,
    largePoster: data.coverImage.extraLarge,
    airing: null,
    status: status,
    airedFrom: dateObjectToTimestamp(data.startDate),
    airedTo: dateObjectToTimestamp(data.endDate),
    season: data.season,
  } as const;

  return preparedAnime;
};
