import { createContext, useContext, useState, type FC, type PropsWithChildren } from 'react';

interface OpenMedia {
  id: number;
  episode: number;
}

interface MediaContext {
  openMedia: (media: OpenMedia) => void;
  closeMedia: () => void;
  media: OpenMedia | null;
  isOpen: boolean;
}

const initialValue = {
  openMedia: () => {},
  closeMedia: () => {},
  media: null,
  isOpen: false,
};

const openMediaContext = createContext<MediaContext>(initialValue);

export const OpenMediaProvider: FC<PropsWithChildren> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [media, setMedia] = useState<OpenMedia | null>(null);

  const openMedia = (media: OpenMedia) => {
    setIsOpen(true);
    setMedia(media);
    document.body.style.overflow = 'hidden';
  };

  const closeMedia = () => {
    setIsOpen(false);
    document.body.style.overflow = 'auto';
  };

  const value = {
    openMedia,
    closeMedia,
    media,
    isOpen,
  };

  return <openMediaContext.Provider value={value}>{children}</openMediaContext.Provider>;
};

OpenMediaProvider.displayName = 'OpenMediaProvider';

export const useOpenMedia = () => {
  const data = useContext(openMediaContext);

  if (!data) {
    throw new Error('useOpenMedia must be used within OpenMediaProvider');
  }

  return data;
};
