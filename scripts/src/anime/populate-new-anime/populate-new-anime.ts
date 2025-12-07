import { prepareAnime } from '../utils/prepare-anime';
import { prepareMappings } from '../../shared/utils/prepare-mappings';
import { fetchAnilistAnime } from '../api/fetch-anilist-anime/fetch-anilist-anime';
import {
  associateGenres,
  insertMedia,
  insertEpisodeMappings,
  insertEpisodes,
  insertGenres,
  insertMappings,
  insertScrapeSources,
  insertTitles,
  hideMedia,
} from '../../shared/services/mutations';
import { prepareGenres } from '../../shared/utils/prepare-genres';
import { fetchAniwatchEpisodes } from '../api/fetch-aniwatch-episodes/fetch-aniwatch-episodes';
import { prepareTitles } from '../../shared/utils/prepare-titles';
import { prepareEpisodesMappings } from '../utils/prepare-episode-mappings';
import { prepareScrapeSources } from '../utils/prepare-scrape-sources';
import { getIdMappings } from '../../shared/utils/get-id-mappings';
import Logger from '../../shared/utils/logger';
import { transaction } from '../../shared/services/transaction';
import { prepareEpisodes } from '../../shared/utils/prepare-episodes';
import { prepareSlug } from '../utils/prepare-slug';
import { getEpisodes } from '../utils/get-episodes';
import { ANILIST_ID, ANIME_TYPE, MOVIE_TYPE } from '../../shared/constants/general';
import { generateMovieEpisode } from '../../shared/utils/generateMovieEpisode';
import { prepareGenresAssociation } from '../../shared/utils/prepareGenresAssociation';

export async function populateNewAnime(anilistId: number) {
  await transaction(async (tx) => {
    const data = await fetchAnilistAnime(anilistId);

    const rawMappings = getIdMappings({ anilistId: data.id, malId: data.idMal });

    const malId = data.idMal;
    const aniwatchId = rawMappings.aniwatchId;

    const preparedAnime = prepareAnime({ ...data, slug: prepareSlug(aniwatchId) });

    const mediaId = await insertMedia(preparedAnime, tx);

    const episodes = data.format === MOVIE_TYPE ? generateMovieEpisode(preparedAnime.title) : await getEpisodes(malId);

    const preparedGenres = prepareGenres(data.genres);
    const preparedTitles = prepareTitles(data.title, mediaId);
    const preparedEpisodes = prepareEpisodes(episodes, mediaId);
    const preparedGenresJoin = prepareGenresAssociation(data.genres, mediaId);
    const preparedMappings = prepareMappings(rawMappings, mediaId, { anilist: data.siteUrl });

    const [dbEpisodesIds] = await Promise.all([
      insertEpisodes(preparedEpisodes, tx),
      insertTitles(preparedTitles, tx),
      insertMappings(preparedMappings, tx),
      insertGenres(preparedGenres, tx),
    ]);

    await associateGenres(preparedGenresJoin, tx);

    if (aniwatchId) {
      const aniwatchEpisodes = await fetchAniwatchEpisodes(aniwatchId);

      const preparedEpisodeMappings = prepareEpisodesMappings(dbEpisodesIds, aniwatchEpisodes);

      const dbEpisodeMappins = await insertEpisodeMappings(preparedEpisodeMappings, tx);

      const preparedScrapeSources = prepareScrapeSources(dbEpisodeMappins, aniwatchEpisodes);

      await insertScrapeSources(preparedScrapeSources, tx);
    } else {
      await hideMedia(mediaId, tx);
    }

    Logger.logPopulationSuccess({ mediaId, externalId: anilistId, type: ANIME_TYPE, providerId: ANILIST_ID });
  });
}
