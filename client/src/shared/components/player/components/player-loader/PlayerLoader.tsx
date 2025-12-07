import './PlayerLoader.css';
import { AnimatePresence, motion } from 'framer-motion';
import { FC } from 'react';

interface Props {
  isLoading: boolean;
}

export const PlayerLoader: FC<Props> = ({ isLoading }) => {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="player-loader"
          transition={{ duration: 0.2 }}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <svg className="spinner" viewBox="0 0 48 48" width="72" height="72" role="img" aria-label="Loading">
            <circle className="spinner__base" cx="24" cy="24" r="18"></circle>

            <g className="spinner__rot">
              <circle
                className="spinner__arc"
                cx="24"
                cy="24"
                r="18"
                stroke-dasharray="6 118"
                stroke-dashoffset="0"
              ></circle>
            </g>
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
