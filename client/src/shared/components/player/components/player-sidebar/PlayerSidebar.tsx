import { AnimatePresence, motion } from 'motion/react';
import { useDownloadEpisode } from '../../../../../queries/useDownloadEpisode';
import { cn } from '../../../../utils/cn/cn';
import { IconButton } from '../../../../ui/icon-button/IconButton';
import { DownloadCompleteIcon } from '../../../../ui/icons/DownloadComplete';
import { DownloadIcon } from '../../../../ui/icons/DownloadIcon';
import { SearchIcon } from '../../../../ui/icons/SearchIcon';
import { useMedia } from '../../providers/MediaProvider';
import './PlayerSidebar.css';
import { usePlayerSidebar } from '../../providers/PlayerSidebarProvider';
import { CloseIcon } from '../../../../ui/icons/CloseIcon';
import { PlayerEpisode } from '../player-episode/PlayerEpisode';

export const PlayerSidebar = () => {
  const { episodes, currentEpisode, id, setEpisode } = useMedia();
  const { downloadEpisode } = useDownloadEpisode();
  const { isOpen, closeSidebar } = usePlayerSidebar();

  const handleDownload = (episode: number) => downloadEpisode({ mediaId: id, episodeNumber: episode });

  const handleEpisodeClick = (ep: number) => {
    if (episodes.find((item) => item.number === ep)?.sources) {
      setEpisode(ep);
    } else {
      handleDownload(ep);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="player-sidebar"
          initial={{ opacity: 0, right: '-28vw' }}
          animate={{ opacity: 1, right: '0' }}
          exit={{ opacity: 0, right: '-28vw' }}
          transition={{ duration: 0.3 }}
        >
          <div className="player-sidebar__container">
            <div className="player-sidebar__header">
              <h4 className="player-sidebar__header-title">List of episodes:</h4>
              <div className="player-sidebar__input">
                <SearchIcon className="player-sidebar__input-icon" />
                <input placeholder="Episode" className="player-sidebar__input-field" />
              </div>
              <IconButton className="player-sidebar__close-icon" onClick={closeSidebar}>
                <CloseIcon />
              </IconButton>
            </div>
            <ul className="player-sidebar__list">
              {episodes.map((item) => (
                <PlayerEpisode
                  key={item.number.toString() + (item.sources?.length || 0).toString()}
                  episode={item}
                  isSelected={currentEpisode === item.number}
                  onClick={handleEpisodeClick}
                />
              ))}
            </ul>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
