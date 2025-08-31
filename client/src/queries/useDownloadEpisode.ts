import { axiosInstance } from '@/shared/modules/axios';
import { useMutation } from '@tanstack/react-query';

interface DownloadOptions {
  mediaId: number;
  episodeNumber: number;
}

const mutationFn = (options: DownloadOptions) =>
  axiosInstance.post(`/media/${options.mediaId}/download`, {
    source: 'ANIWATCH',
    episode: options.episodeNumber,
  });

export const useDownloadEpisode = () => {
  const { mutate } = useMutation({ mutationFn: mutationFn });

  const downloadEpisode = (options: DownloadOptions) => {
    mutate(options);
  };

  return { downloadEpisode };
};
