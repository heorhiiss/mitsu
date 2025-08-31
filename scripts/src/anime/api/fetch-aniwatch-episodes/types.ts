export interface EpisodeApiResponse {
  status: number;
  data: {
    totalEpisodes: number;
    episodes: AniwatchEpisode[];
  };
}

export interface AniwatchEpisode {
  title: string;
  episodeId: string;
  number: number;
  isFiller: boolean;
}
