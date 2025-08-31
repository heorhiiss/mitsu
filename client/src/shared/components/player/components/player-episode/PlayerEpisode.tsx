import { type FC } from 'react';
import { IconButton } from '../../../../ui/icon-button/IconButton';
import { cn } from '../../../../utils/cn/cn';
import { DownloadCompleteIcon } from '../../../../ui/icons/DownloadComplete';
import { DownloadIcon } from '../../../../ui/icons/DownloadIcon';
import './PlayerEpisode.css';
import { ProgressRing } from '../../../../ui/progress-ring/ProgressRing';

interface EpisodeSource {
  url: string;
  provider: string;
}

interface Props {
  isSelected: boolean;
  episode: {
    title: string;
    number: number;
    sources: EpisodeSource[];
    loadingPercentage: number | null;
  };
  onClick: (episodeNumber: number) => void;
}

export const PlayerEpisode: FC<Props> = ({ episode, isSelected, onClick }) => {
  return (
    <li className={cn('player-episode', isSelected && 'selected')} onClick={() => onClick(episode.number)}>
      <span className="player-episode__number">{episode.number}</span>
      <span className="player-episode__title">{episode.title}</span>
      <IconButton
        disabled={!!episode.sources}
        className={cn('player-episode__download', episode.sources && 'downloaded')}
      >
        {episode.sources ? null : episode.loadingPercentage !== null ? (
          <ProgressRing percentage={episode.loadingPercentage!} />
        ) : (
          <DownloadIcon />
        )}
      </IconButton>
    </li>
  );
};
