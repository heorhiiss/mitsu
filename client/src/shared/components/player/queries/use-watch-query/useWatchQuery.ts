import { axiosInstance } from '@/shared/modules/axios';
import { useQuery } from '@tanstack/react-query';

const queryFn = (id: number) => axiosInstance.get<Media[]>(`/watch/${id}`);

export const WATCH_MEDIA_QUERY_KEY = 'WATCH_MEDIA';

export const useWatchQuery = (mediaId: number) => {
  const { data, isLoading } = useQuery({
    queryFn: () => queryFn(mediaId),
    queryKey: [WATCH_MEDIA_QUERY_KEY, mediaId],
    refetchInterval: 10000,
  });

  return { data: data?.data, isLoading };
};

interface MediaSource {
  url: string;
  provider: string;
  subtitles: Subtitle[];
}

interface Subtitle {
  lang: string;
  url: string;
}

interface Media {
  title: string;
  number: number;
  sources: MediaSource[];
  loadingPercentage: number | null;
}
