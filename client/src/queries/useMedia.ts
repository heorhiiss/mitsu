import type { Media } from '../shared/types/media';
import { useQuery } from '@tanstack/react-query';
import { axiosInstance } from '@/shared/modules/axios';

const queryFn = (id: number) => axiosInstance.get<Media>(`/media/${id}`);

export const useMedia = (id: number) => {
  const { data, isLoading } = useQuery({
    queryFn: () => queryFn(id),
    queryKey: ['MEDIA', id],
  });

  return { data: data?.data, isLoading };
};
