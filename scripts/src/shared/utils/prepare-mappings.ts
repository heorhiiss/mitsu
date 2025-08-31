import { type Mapping } from "../../db/types";
import { idToProviderIdMap } from "../constants/general";
import { ProviderId, ProviderIdMap } from "../types/general";

interface SiteUrls {
  anilist?: string;
  mal?: string;
  tmdb?: string;
  imdb?: string;
  aniwatch?: string;
  yts?: string;
}

export const prepareMappings = (rawMap: ProviderIdMap, mediaId: number, siteUrls: SiteUrls) => {
  const generateMap = (
    providerId: ProviderId,
    providerMediaId: number | string,
    providerMediaUrl: string | null = null
  ) => ({
    mediaId: mediaId,
    providerId,
    providerMediaId: String(providerMediaId),
    providerMediaUrl,
  });

  const res: Mapping[] = [];

  for (let key in rawMap) {
    if (!rawMap[key]) continue;

    const providerId = idToProviderIdMap[key] as ProviderId;

    res.push(generateMap(providerId, rawMap[key], siteUrls[key.replace("Id", "")]));
  }

  return res;
};
