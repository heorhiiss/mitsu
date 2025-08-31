import { fetchEpisodes } from "../api/fetch-episodes/fetch-episodes";

export const getEpisodes = async (malId: number | string) => {
  const data = await fetchEpisodes(malId);

  const episodes = data.map((item, index) => ({
    title: item.title,
    number: index + 1,
    releasedAt: new Date(item.aired),
    score: item.score?.toString(),
    filler: item.filler,
    recap: item.recap,
  }));

  return episodes;
};
