import { MediaCard } from '../media-card/MediaCard';
import './MediaContainer.css';
import { FC } from 'react';
import { Media, MediaWithLoadingInfo } from '@/shared/types/media';

interface Props {
  data: MediaWithLoadingInfo[];
}

export const MediaContainer: FC<Props> = ({ data }) => {
  return (
    <div className="media-container">
      <h3 className="media-container__title">My Anime</h3>
      <ul className="media-container__content">
        {data.map((item) => (
          <MediaCard
            key={item.id}
            title={item.title}
            year={item.year}
            coverImage={item.largePoster}
            id={item.id}
            downloadProgress={item.downloadProgress}
            downloadStatus={item.downloadStatus}
            type={item.type}
          />
        ))}
      </ul>
    </div>
  );
};
