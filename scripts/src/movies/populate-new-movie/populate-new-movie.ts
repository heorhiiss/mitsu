import { generateMovieEpisode } from '../../shared/utils/generateMovieEpisode';
import {
  associateGenres,
  insertEpisodeMappings,
  insertEpisodes,
  insertGenres,
  insertMappings,
  insertMedia,
  insertTitles,
  insertTorrentSources,
} from '../../shared/services/mutations';
import { transaction } from '../../shared/services/transaction';
import { getIdMappings } from '../../shared/utils/get-id-mappings';
import { prepareMovie } from '../utils/prepare-movie';
import { prepareGenres } from '../../shared/utils/prepare-genres';
import { prepareEpisodes } from '../../shared/utils/prepare-episodes';
import { prepareTitles } from '../../shared/utils/prepare-titles';
import { prepareMappings } from '../../shared/utils/prepare-mappings';
import { prepareEpisodeMapping } from '../utils/prepare-episode-mapping';
import { prepareTorrentSources } from '../utils/prepare-torrent-sources';
import { fetchMovie } from '../api/fetch-movie/fetch-movie';
import { prepareGenresAssociation } from '../../shared/utils/prepareGenresAssociation';

import Logger from '../../shared/utils/logger';
import { MOVIE_TYPE, YTS_ID } from '../../shared/constants/general';
export const populateNewMovie = async (ytsId: number) => {
  await transaction(async (tx) => {
    const data = await fetchMovie(ytsId);

    const rawMappings = getIdMappings({ ytsId });

    // It sets type movie to ANIME!!!
    const preparedMovie = prepareMovie(data);

    const mediaId = await insertMedia(preparedMovie, tx);

    const preparedGenres = prepareGenres(data.genres);
    const preparedTitles = prepareTitles({ english: data.title_english }, mediaId);
    const preparedMappings = prepareMappings(rawMappings, mediaId, { yts: data.url });
    const preparedEpisodes = prepareEpisodes(generateMovieEpisode(data.title), mediaId);

    const [[{ id: episodeId }]] = await Promise.all([
      insertEpisodes(preparedEpisodes, tx),
      insertMappings(preparedMappings, tx),
      insertTitles(preparedTitles, tx),
      insertGenres(preparedGenres, tx),
    ]);

    const preparedEpisodeMapping = prepareEpisodeMapping(episodeId);
    const preparedGenresJoin = prepareGenresAssociation(data.genres, mediaId);

    const [[{ id: episodeMappingId }]] = await Promise.all([
      insertEpisodeMappings(preparedEpisodeMapping, tx),
      associateGenres(preparedGenresJoin, tx),
    ]);

    const preparedTorrentSources = prepareTorrentSources(data.torrents, episodeMappingId);

    await insertTorrentSources(preparedTorrentSources, tx);

    Logger.logPopulationSuccess({ type: MOVIE_TYPE, mediaId, externalId: ytsId, providerId: YTS_ID });
  });
};
