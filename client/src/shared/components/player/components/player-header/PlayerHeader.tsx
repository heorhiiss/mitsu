import type { FC } from 'react';
import { IconButton } from '../../../../ui/icon-button/IconButton';
import { ArrowLeftIcon } from '../../../../ui/icons/ArrowLeftIcon';
import { usePlayer } from '../../providers/PlayerProvider';
import './PlayerHeader.css';
import { ListIcon } from '../../../../ui/icons/ListIcon';
import { CastIcon } from '../../../../ui/icons/CastIcon';
import { useMedia } from '../../providers/MediaProvider';
import { usePlayerSidebar } from '../../providers/PlayerSidebarProvider';

interface Props {
  onClose: () => void;
}

export const PlayerHeader: FC<Props> = ({ onClose }) => {
  const { isFullScreen, exitFullScreen, openControls } = usePlayer();
  const { openSidebar } = usePlayerSidebar();

  const { episodes, currentEpisode, format, title } = useMedia();

  const episode = episodes.find((item) => item.number === currentEpisode)!;

  const handleClose = () => {
    if (isFullScreen) exitFullScreen();
    onClose();
  };

  const handleOpenSidebar = () => {
    openControls();
    openSidebar();
  };

  const isTv = format === 'TV';

  const mediaTitle = isTv ? (
    <>
      {title}&nbsp; &bull; &nbsp; Episode {currentEpisode}&nbsp; &bull; &nbsp; {episode.title}
    </>
  ) : (
    episode.title
  );

  return (
    <div className="player-header">
      <IconButton className="player-header__button" onClick={handleClose}>
        <ArrowLeftIcon />
      </IconButton>
      <h2 className="player-header__title">{mediaTitle}</h2>
      <div className="player-header__actions">
        <IconButton className="player-header__button">
          <CastIcon />
        </IconButton>
        {isTv && (
          <IconButton className="player-header__button" onClick={handleOpenSidebar}>
            <ListIcon />
          </IconButton>
        )}
      </div>
    </div>
  );
};

// close siddebar when no mouseover the same as controls
// if sidebar open - controls are open
// if sidebar open and we click on overlay - sidebar closes but not controls - second click is needed
