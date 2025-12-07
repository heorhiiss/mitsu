import { useQuery } from '@tanstack/react-query';
import type { Media } from '../../../shared/types/media';
import { axiosInstance } from '@/shared/modules/axios';

const queryFn = (query: string) => axiosInstance.get<Media[]>(`/media?query=${query}`);

export const SEARCH_MEDIA_QUERY_KEY = 'SEARCH_MEDIA';

export const useSearchMediaQuery = (query: string) => {
  const { data, isLoading } = useQuery({
    queryFn: () => queryFn(query),
    queryKey: [SEARCH_MEDIA_QUERY_KEY, query],
    refetchInterval: 10000,
    enabled: !!query.trim(),
  });

  return { data: data?.data, isLoading };
};
