import { useQuery } from '@tanstack/react-query';
import { axiosInstance } from '@/shared/modules/axios';

const queryFn = (url: string) =>
  axiosInstance.get<string>(url, {
    headers: {
      'Content-Type': 'text/vtt',
    },
  });

export const useSubtitles = (url: string | null) => {
  const { data } = useQuery({
    queryFn: () => queryFn(url!),
    queryKey: ['SUBTITLES', url],
    refetchInterval: 0,
    enabled: !!url,
  });

  return { data: data?.data };
};
