import { useQuery } from '@tanstack/react-query';
import type { Media } from '../../../shared/types/media';
import { axiosInstance } from '@/shared/modules/axios';

const queryFn = () => axiosInstance.get<Media[]>('/media?status=loaded');

export const MY_MEDIA_QUERY_KEY = 'MY_MEDIA';

export const useMyMedia = () => {
  const { data, isLoading } = useQuery({
    queryFn,
    queryKey: [MY_MEDIA_QUERY_KEY],
    refetchInterval: 10000,
  });

  return { data: data?.data, isLoading };
};
