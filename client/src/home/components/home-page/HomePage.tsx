import { useMyMediaQuery } from '../../queries/use-my-media-query/useMyMediaQuery';
import { MediaContainer } from '../../../shared/components/media-container/MediaContainer';

export const HomePage = () => {
  const { data } = useMyMediaQuery();

  if (!data) return null;

  return <MediaContainer data={data} />;
};
