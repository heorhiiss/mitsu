import { Range } from '../../../../ui/range/Range';
import { usePlayer } from '../../providers/PlayerProvider';
import './PlayerTrack.css';

export const PlayerTrack = () => {
  const { currentTime, duration, seekTo } = usePlayer();

  const handleTrackChange = (value: number) => {
    seekTo(value);
  };

  return (
    <div className="player-track">
      <span className="player-track__time">{minutesToHMS(currentTime)}</span>
      <Range className="player-track__range" value={getPercent(duration, currentTime)} onChange={handleTrackChange} />
      <span className="player-track__time">{minutesToHMS(duration)}</span>
    </div>
  );
};

function minutesToHMS(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = Math.floor(totalSeconds % 60);

  const pad = (n: number) => n.toString().padStart(2, '0');

  if (hours > 0) {
    return `${hours}:${pad(mins)}:${pad(secs)}`;
  } else {
    return `${mins}:${pad(secs)}`;
  }
}

function getPercent(duration: number, currentTime: number): number {
  if (!duration || !currentTime) return 0;
  return Math.min(100, Math.max(0, (currentTime / duration) * 100));
}
