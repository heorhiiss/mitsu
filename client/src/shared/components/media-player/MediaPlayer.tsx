import type { FC } from 'react';
import { Player } from '../player/Player';
import { useMedia } from '../../../queries/useMedia';
import { useWatchMedia } from '../../../queries/useWatchMedia';

interface Props {
  id: number;
  episode: number;
  onClose: () => void;
}

export const MediaPlayer: FC<Props> = (media) => {
  const { data: episodeSources } = useWatchMedia(media.id);
  const { data } = useMedia(media.id);

  if (!data || !episodeSources) return;

  return (
    <Player
      media={{ episodes: episodeSources, id: media.id, currentEpisode: 1, format: data.format, title: data.title }}
      onClose={media.onClose}
    />
  );
};
