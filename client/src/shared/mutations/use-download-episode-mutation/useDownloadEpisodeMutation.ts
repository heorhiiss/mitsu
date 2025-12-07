import { axiosInstance } from '@/shared/modules/axios';
import { useMutation } from '@tanstack/react-query';

interface DownloadData {
  mediaId: number;
  source?: string;
  episodeNumber: number;
}

const mutationFn = (options: DownloadData) =>
  axiosInstance.post(`/media/${options.mediaId}/download`, {
    source: options.source,
    episode: options.episodeNumber,
  });

export const useDownloadEpisodeMutation = () => {
  const { mutate } = useMutation({ mutationFn: mutationFn });

  const downloadEpisode = (options: DownloadData) => {
    mutate(options);
  };

  return { downloadEpisode };
};
