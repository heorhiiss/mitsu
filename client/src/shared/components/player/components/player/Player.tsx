import { useState, type FC } from 'react';
import { PlayerContainer } from '../player-container/PlayerContainer';
import { useMediaQuery } from '../../queries/use-media-query/useMediaQuery';
import { useWatchQuery } from '../../queries/use-watch-query/useWatchQuery';
import { PlayerLoader } from '../player-loader/PlayerLoader';
import { AnimatePresence, motion } from 'motion/react';
import { ProgressRing } from '@/shared/ui/progress-ring/ProgressRing';

interface Props {
  id: number;
  episode: number;
  onClose: () => void;
}

export const Player: FC<Props> = (media) => {
  const [isLoading, setIsLoading] = useState(true);

  const { data: episodeSources } = useWatchQuery(media.id);
  const { data } = useMediaQuery(media.id);

  if (!data || !episodeSources) return;

  return (
    <>
      <PlayerLoader isLoading={isLoading} />
      <PlayerContainer
        onMetadataLoaded={() => setIsLoading(false)}
        media={{ episodes: episodeSources, id: media.id, currentEpisode: 1, format: data.format, title: data.title }}
        onClose={media.onClose}
      />
    </>
  );
};
