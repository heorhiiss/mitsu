import { processAnime } from '../anime/process-anime/process-anime';
import { processMovie } from '../movies/process-movie/process-movie';
import { ANILIST_ID, ANIME_TYPE, MEDIA_TYPES, MOVIE_TYPE, YTS_ID } from '../shared/constants/general';
import { MEDIA_TYPE } from '../shared/types/general';
import Logger from '../shared/utils/logger';

start();

async function start() {
  // @ts-ignore
  const id = validateId(process.env.ID);
  // @ts-ignore
  const type = validateType(process.env.TYPE);

  validateType(type);

  if (type === ANIME_TYPE) {
    Logger.greetMedia({ type: ANIME_TYPE, externalId: id, providerId: ANILIST_ID });

    await processAnime(id);
  } else if (type === MOVIE_TYPE) {
    Logger.greetMedia({ type: MOVIE_TYPE, externalId: id, providerId: YTS_ID });

    await processMovie(Number(id));
  }
}

function validateType(t: unknown) {
  if (typeof t === 'string' && !MEDIA_TYPES.includes(t as MEDIA_TYPE)) {
    throw new Error(`TYPE env variable sould be either ${ANIME_TYPE} or ${MOVIE_TYPE}`);
  }

  return t;
}

function validateId(id: unknown) {
  if (!id || Number.isNaN(Number(id))) {
    throw new Error(`ID env variable sould be either string or number and can not be empty`);
  }

  return Number(id);
}
