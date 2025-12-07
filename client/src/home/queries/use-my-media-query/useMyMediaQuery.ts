import { useQuery } from '@tanstack/react-query';
import type { MediaWithLoadingInfo } from '../../../shared/types/media';
import { axiosInstance } from '@/shared/modules/axios';

const queryFn = () => axiosInstance.get<MediaWithLoadingInfo[]>('/media?status=loaded');

export const MY_MEDIA_QUERY_KEY = 'MY_MEDIA';

export const useMyMediaQuery = () => {
  const { data, isLoading } = useQuery({
    queryFn,
    queryKey: [MY_MEDIA_QUERY_KEY],
    refetchInterval: 10000,
  });

  return { data: data?.data, isLoading };
};
