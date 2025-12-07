import { useQuery } from '@tanstack/react-query';
import { axiosInstance } from '@/shared/modules/axios';

const queryFn = (url: string) =>
  axiosInstance.get<string>(url, {
    headers: {
      'Content-Type': 'text/vtt',
    },
  });

export const SUBTITLES_QUERY_KEY = 'SUBTITLES';

export const useSubtitlesQuery = (url: string | null) => {
  const { data } = useQuery({
    queryFn: () => queryFn(url!),
    queryKey: [SUBTITLES_QUERY_KEY, url],
    refetchInterval: 0,
    enabled: !!url,
  });

  return { data: data?.data };
};
