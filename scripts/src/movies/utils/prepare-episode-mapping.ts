import { EpisodeMapping } from "../../db/types";
import { YTS_ID } from "../../shared/constants/general";

export const prepareEpisodeMapping = (episodeId: number) => {
  const episodeMapping: Omit<EpisodeMapping, "id"> = {
    episodeId,
    providerId: YTS_ID,
    type: "TORRENT",
    providerEpisodeId: null,
  };

  return episodeMapping;
};
