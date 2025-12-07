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
import { useDownloadEpisodeMutation } from '../../mutations/use-download-episode-mutation/useDownloadEpisodeMutation';
import { DownloadIcon } from '../../ui/icons/DownloadIcon';
import { MediaType } from '@/shared/types/media';

interface Props {
  title: string;
  year: number;
  coverImage: string;
  id: number;
  downloadStatus: 'NOT_LOADED' | 'LOADING' | 'LOADED';
  downloadProgress: number;
  type: MediaType;
}

export const MediaCard: FC<Props> = ({ title, year, coverImage, downloadProgress, downloadStatus, id, type }) => {
  const { openMedia } = useOpenMedia();
  const { downloadEpisode } = useDownloadEpisodeMutation();

  const isLoaded = downloadStatus === 'LOADED';
  const isLoading = downloadStatus === 'LOADING';

  return (
    <li className={cn('media-card', isLoading && 'media-card_loadig')}>
      <div className="media-card__img-container">
        <img className="media-card__img" alt={title} src={coverImage} />
        <div className="media-card__overlay" />

        {isLoading && <span className="media-card__loaded-percentage">{downloadProgress}%</span>}

        {isLoading ? (
          <ProgressRing percentage={downloadProgress} />
        ) : isLoaded ? (
          <div className="media-card__play-button">
            <IconButton onClick={() => openMedia({ id, episode: 1 })}>
              <PlayIcon />
            </IconButton>
          </div>
        ) : (
          <div className="media-card__play-button">
            <IconButton
              onClick={() =>
                downloadEpisode({ mediaId: id, episodeNumber: 1, source: type === 'ANIME' ? 'ANIWATCH' : 'YTS' })
              }
            >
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
