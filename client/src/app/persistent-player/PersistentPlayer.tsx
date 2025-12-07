import { AnimatePresence, motion } from 'motion/react';
import { useOpenMedia } from '../providers/open-media-provider/OpenMediaProvider';
import { Player } from '../../shared/components/player/components/player/Player';
import './PersistentPlayer.css';

export const PersistentPlayer = () => {
  const { media, isOpen, closeMedia } = useOpenMedia();

  if (!media) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.1 }}
          className="persistent-player"
        >
          <Player onClose={closeMedia} {...media} />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
