import { type FC, useRef } from 'react';
import { PlayerProvider } from '../../providers/PlayerProvider';

import './PlayerContainer.css';
import { PlayerHeader } from '../player-header/PlayerHeader';
import { PlayerTrack } from '../player-track/PlayerTrack';
import { PlayerFooter } from '../player-footer/PlayerFooter';
import { PlayerOverlay } from '../player-overlay/PlayerOverlay';
import { MediaProvider } from '../../providers/MediaProvider';
import { PlayerVideo } from '../player-video/PlayerVideo';
import { PlayerSidebar } from '../player-sidebar/PlayerSidebar';
import { PlayerSidebarProvider } from '../../providers/PlayerSidebarProvider';
import { Episode } from '../../../../types/media';

interface Props {
  media: PlayerMediaData;
  onClose: () => void;
  onMetadataLoaded: () => void;
}

interface PlayerMediaData {
  id: number;
  title: string;
  format: 'MOVIE' | 'TV';
  currentEpisode: number;
  episodes: Episode[];
}

export const PlayerContainer: FC<Props> = ({ media, onClose, onMetadataLoaded }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <PlayerSidebarProvider>
      <MediaProvider media={media}>
        <PlayerProvider onMetadataLoaded={onMetadataLoaded} videoElementRef={videoRef} containerRef={containerRef}>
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
