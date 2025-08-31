import { GraphQLClient } from "graphql-request";
import { AniListResponse } from "./types";
import { anilistGQL } from "./gql";
import { retryFnWrapper } from "../../../shared/utils/retry-fn-wrapper";

const API_URL = "https://graphql.anilist.co";

const client = new GraphQLClient(API_URL);

export const fetchAnilistAnime = retryFnWrapper(async (id: number | string) => {
  const data = await client.request<AniListResponse>(anilistGQL, { id });
  return data.Media;
});
