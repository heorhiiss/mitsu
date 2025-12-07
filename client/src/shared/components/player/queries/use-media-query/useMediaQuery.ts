import type { Media } from '../../../../types/media';
import { useQuery } from '@tanstack/react-query';
import { axiosInstance } from '@/shared/modules/axios';

const queryFn = (id: number) => axiosInstance.get<Media>(`/media/${id}`);

export const MEDIA_QUERY_KEY = 'MEDIA';

export const useMediaQuery = (id: number) => {
  const { data, isLoading } = useQuery({
    queryFn: () => queryFn(id),
    queryKey: [MEDIA_QUERY_KEY, id],
  });

  return { data: data?.data, isLoading };
};
