import { type FC, useRef } from 'react';
import { PlayerProvider } from './providers/PlayerProvider';

import './Player.css';
import { PlayerHeader } from './components/player-header/PlayerHeader';
import { PlayerTrack } from './components/player-track/PlayerTrack';
import { PlayerFooter } from './components/player-footer/PlayerFooter';
import { PlayerOverlay } from './components/player-overlay/PlayerOverlay';
import { MediaProvider } from './providers/MediaProvider';
import { PlayerVideo } from './components/player-video/PlayerVideo';
import { PlayerSidebar } from './components/player-sidebar/PlayerSidebar';
import { PlayerSidebarProvider } from './providers/PlayerSidebarProvider';
import { Episode } from '../../types/media';

interface Props {
  media: PlayerMediaData;
  onClose: () => void;
}

interface PlayerMediaData {
  id: number;
  title: string;
  format: 'MOVIE' | 'TV';
  currentEpisode: number;
  episodes: Episode[];
}

export const Player: FC<Props> = ({ media, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <PlayerSidebarProvider>
      <MediaProvider media={media}>
        <PlayerProvider videoElementRef={videoRef} containerRef={containerRef}>
          <div className="player" ref={containerRef}>
            <PlayerVideo ref={videoRef} />
            <PlayerOverlay>
              <PlayerHeader onClose={onClose} />
              <PlayerTrack />
              <PlayerFooter />
            </PlayerOverlay>
            <PlayerSidebar />
          </div>
        </PlayerProvider>
      </MediaProvider>
    </PlayerSidebarProvider>
  );
};
