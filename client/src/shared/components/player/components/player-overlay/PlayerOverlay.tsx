import { type FC, type PropsWithChildren } from 'react';
import './PlayerOverlay.css';
import { usePlayer } from '../../providers/PlayerProvider';
import { AnimatePresence } from 'motion/react';
import { motion } from 'motion/react';
import { usePlayerSidebar } from '../../providers/PlayerSidebarProvider';

export const PlayerOverlay: FC<PropsWithChildren> = ({ children }) => {
  const { isControlsOpen, isPaused, pause, play } = usePlayer();
  const { closeSidebar, isOpen } = usePlayerSidebar();

  const togglePlay = () => {
    if (isOpen) {
      closeSidebar();
    } else {
      if (isPaused) play();
      if (!isPaused) pause();
    }
  };

  return (
    <>
      <AnimatePresence>
        {isControlsOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="player-bg-overlay" />
            {children}
          </motion.div>
        )}
      </AnimatePresence>
      <div className="player-click-overlay" onClick={togglePlay} />
    </>
  );
};
