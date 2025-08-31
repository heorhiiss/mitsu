import { useMyMedia } from '@/media/queries/use-my-media/useMyMedia';
import { MediaContainer } from '../../../shared/components/media-container/MediaContainer';

export const HomePage = () => {
  const { data } = useMyMedia();

  if (!data) return null;

  return <MediaContainer data={data} />;
};
