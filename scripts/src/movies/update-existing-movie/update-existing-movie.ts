import { MOVIE_TYPE, YTS_ID } from "../../shared/constants/general";
import { insertEpisodeMappings, insertTorrentSources, updateMedia } from "../../shared/services/mutations";
import { selectEpisodeByNumber, selectEpisodeMapping, selectMedia } from "../../shared/services/queries";
import { transaction } from "../../shared/services/transaction";
import { prepareMovie } from "../utils/prepare-movie";
import { prepareEpisodeMapping } from "../utils/prepare-episode-mapping";
import { prepareTorrentSources } from "../utils/prepare-torrent-sources";
import Logger from "../../shared/utils/logger";
import { fetchMovie } from "../api/fetch-movie/fetch-movie";

export const updateExistingMovie = async (ytsId: number, mediaId: number) => {
  await transaction(async (tx) => {
    const [media, data] = await Promise.all([selectMedia(mediaId), fetchMovie(ytsId)]);

    if (media.type === MOVIE_TYPE) await updateMedia({ ...prepareMovie(data), mediaId }, tx);

    const episode = await selectEpisodeByNumber(mediaId, 1);
    const ytsEpisodeMapping = await selectEpisodeMapping(episode.id, YTS_ID);

    if (!ytsEpisodeMapping) {
      const preparedEpisodeMapping = prepareEpisodeMapping(episode.id);

      const [{ id: episodeMappingId }] = await insertEpisodeMappings(preparedEpisodeMapping, tx);

      const preparedTorrentSources = prepareTorrentSources(data.torrents, episodeMappingId);

      await insertTorrentSources(preparedTorrentSources, tx);

      Logger.logEpisodesAllExistButSourcesAdded({ type: MOVIE_TYPE, mediaId: episode.mediaId });
    } else {
      Logger.logEpisodesAlreadyExist({ type: MOVIE_TYPE, mediaId: mediaId });
    }
  });
};
