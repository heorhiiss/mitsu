import { useQuery } from '@tanstack/react-query';
import type { EpisodeSource } from '../shared/types/media';
import { axiosInstance } from '@/shared/modules/axios';

interface Media {
  id: number;
  episode: number;
}

const queryFn = (media: Media) => () =>
  axiosInstance.get<EpisodeSource[]>(`/storage/media/${media?.id}/${media?.episode}`);

export const useEpisodeSource = (media: Media) => {
  const { data, isLoading } = useQuery({
    queryFn: queryFn(media),
    queryKey: ['MEDIA', media?.id, media?.episode],
  });

  return { data: data?.data, isLoading };
};
