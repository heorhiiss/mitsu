import { createContext, useContext, useState, type FC, type PropsWithChildren } from 'react';
import { Episode } from '../../../types/media';

interface MediaContext {
  id: number;
  title: string;
  format: 'MOVIE' | 'TV';
  currentEpisode: number;
  episodes: Episode[];
  setEpisode: (ep: number) => void;
}

const mediaContext = createContext<MediaContext>({} as MediaContext);

export const MediaProvider: FC<PropsWithChildren<{ media: Omit<MediaContext, 'setEpisode'> }>> = ({
  children,
  media,
}) => {
  const [currentEpisode, setCurrentEpisode] = useState(media.currentEpisode);

  const setEpisode = (ep: number) => setCurrentEpisode(ep);

  return <mediaContext.Provider value={{ ...media, currentEpisode, setEpisode }}>{children}</mediaContext.Provider>;
};

export const useMedia = () => {
  const data = useContext(mediaContext);

  if (!data) {
    throw new Error('useMedia can be used only inside of MediaProvider');
  }

  return data;
};
