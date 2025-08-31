import { updateAnimeEpisodes } from "../anime/update-anime-episodes/update-anime-episodes";
import { ANIME_TYPE } from "../shared/constants/general";
import { selectMedia } from "../shared/services/queries";

start();

async function start() {
  const id = validateId(process.env.ID);

  await updateAnimeEpisodes(id);
}

function validateId(id: unknown) {
  if (!id || Number.isNaN(Number(id))) {
    throw new Error(`ID env variable sould be number and can not be empty`);
  }

  return Number(id);
}
