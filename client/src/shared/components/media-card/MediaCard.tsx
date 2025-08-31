import type { FC } from 'react';
import { CheckIcon } from '../../ui/icons/CheckIcon';
import { HeartIcon } from '../../ui/icons/HeartIcon';
import { PlayIcon } from '../../ui/icons/PlayIcon';
import { VerticalMoreIcon } from '../../ui/icons/VerticalMoreIcon';
import { IconButton } from '../../ui/icon-button/IconButton';

import './MediaCard.css';
import { useOpenMedia } from '../../../app/providers/open-media-provider/OpenMediaProvider';
import { cn } from '../../utils/cn/cn';
import { ProgressRing } from '../../ui/progress-ring/ProgressRing';
import { useDownloadEpisode } from '../../../queries/useDownloadEpisode';
import { DownloadIcon } from '../../ui/icons/DownloadIcon';

interface Props {
  title: string;
  year: number;
  loadingPercentage: null | number;
  coverImage: string;
  id: number;
  isLoaded: boolean;
}

export const MediaCard: FC<Props> = ({ title, year, coverImage, loadingPercentage, isLoaded, id }) => {
  const { openMedia } = useOpenMedia();
  const { downloadEpisode } = useDownloadEpisode();

  return (
    <li className={cn('media-card', loadingPercentage && 'media-card_loadig')}>
      <div className="media-card__img-container">
        <img className="media-card__img" alt={title} src={coverImage} />
        <div className="media-card__overlay"></div>

        {loadingPercentage && <span className="media-card__loaded-percentage">{loadingPercentage}%</span>}

        {loadingPercentage ? (
          <ProgressRing percentage={loadingPercentage} />
        ) : isLoaded ? (
          <div className="media-card__play-button">
            <IconButton onClick={() => openMedia({ id, episode: 1 })}>
              <PlayIcon />
            </IconButton>
          </div>
        ) : (
          <div className="media-card__play-button">
            <IconButton onClick={() => downloadEpisode({ mediaId: id, episodeNumber: 1 })}>
              <DownloadIcon />
            </IconButton>
          </div>
        )}
        <div className="media-card__actions">
          <IconButton>
            <CheckIcon />
          </IconButton>
          <IconButton>
            <HeartIcon />
          </IconButton>
          <IconButton>
            <VerticalMoreIcon />
          </IconButton>
        </div>
      </div>
      <h5 className="media-card__title">{title}</h5>
      <p className="media-card__year">{year}</p>
    </li>
  );
};
