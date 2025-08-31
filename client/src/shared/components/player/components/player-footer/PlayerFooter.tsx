import { IconButton } from '../../../../ui/icon-button/IconButton';
import { BackwardIcon } from '../../../../ui/icons/BackwardIcon';
import { EnterFullScreenIcon } from '../../../../ui/icons/EnterFullScreenIcon';
import { ForwardIcon } from '../../../../ui/icons/ForwardIcon';
import { HeartIcon } from '../../../../ui/icons/HeartIcon';
import { PictureInPictureIcon } from '../../../../ui/icons/PictureInPictureIcon';
import { PlayIcon } from '../../../../ui/icons/PlayIcon';
import { SettingsIcon } from '../../../../ui/icons/SettingsIcon';
import { SoundIcon } from '../../../../ui/icons/SoundIcon';
import { SubtitlesIcon } from '../../../../ui/icons/SubtitlesIcon';
import { usePlayer } from '../../providers/PlayerProvider';
import './PlayerFooter.css';
import { ExitFullScreenIcon } from '../../../../ui/icons/ExitFullScreenIcon';
import { MutedIcon } from '../../../../ui/icons/MutedIcon';
import { PauseIcon } from '../../../../ui/icons/PauseIcon';
import { Range } from '../../../../ui/range/Range';
import { useRef, useState } from 'react';
import Dropdown from '../../../../ui/dropdown/Dropdown';
import DropdownItem from '../../../../ui/dropdown/components/dropdown-item/DropdownItem';
import { KeyboardArrowRight } from '../../../../ui/icons/KeyboardArrowRight';
import { useMedia } from '../../providers/MediaProvider';
import { OutlinedSubtitlesIcon } from '../../../../ui/icons/OutlinedSubtitlesIcon';

export const PlayerFooter = () => {
  const {
    duration,
    currentTime,
    volume,
    isFullScreen,
    enterFullScreen,
    exitFullScreen,
    setVolume,
    isMuted,
    unmute,
    mute,
    isPaused,
    play,
    pause,
    rewindBackward,
    rewindForward,
    setSubtitlesLang,
    subtitlesLang,
    openPip,
  } = usePlayer();

  const { episodes, currentEpisode } = useMedia();

  const episode = episodes.find((item) => item.number === currentEpisode);

  const hasEnglishSubs = episode?.sources[0].subtitles.some((item) => item.lang === 'eng');

  const handleVolumeChange = (value: number) => {
    setVolume(value / 100);
  };

  const toggleFullScreen = () => (isFullScreen ? exitFullScreen() : enterFullScreen());

  const toggleMute = () => (isMuted ? unmute() : mute());

  const togglePlay = () => (isPaused ? play() : pause());

  const toggleSubtitles = () => setSubtitlesLang(subtitlesLang ? null : 'eng');

  return (
    <div className="player-footer">
      <div className="player-footer__controls">
        <IconButton className="player-footer__icon" onClick={rewindBackward}>
          <BackwardIcon />
        </IconButton>
        <IconButton className="player-footer__icon" onClick={togglePlay}>
          {isPaused ? <PlayIcon /> : <PauseIcon />}
        </IconButton>
        <IconButton className="player-footer__icon" onClick={rewindForward}>
          <ForwardIcon />
        </IconButton>
      </div>
      <p className="player-footer__endtime">Ends at {getEndsAt(duration - currentTime)}</p>
      <div className="player-footer__actions">
        {/* <IconButton className="player-footer__icon">
          <HeartIcon />
        </IconButton> */}
        {hasEnglishSubs && (
          <IconButton className="player-footer__icon" onClick={toggleSubtitles}>
            {subtitlesLang ? <SubtitlesIcon /> : <OutlinedSubtitlesIcon />}
          </IconButton>
        )}
        <IconButton className="player-footer__icon" onClick={toggleMute}>
          {isMuted ? <MutedIcon /> : <SoundIcon />}
        </IconButton>
        <Range className="player-footer__range" value={isMuted ? 0 : volume * 100} onChange={handleVolumeChange} />
        {/* <IconButton
          className="player-footer__icon"
          onClick={() => setIsSettingsOpen((prev) => !prev)}
          ref={settingsButtonRef}
        >
          <SettingsIcon />
        </IconButton>
        <Dropdown
          anchor={settingsButtonRef}
          onClose={() => setIsSettingsOpen(false)}
          isOpen={isSettingsOpen}
          position={{ bottom: 120, right: 30 }}
          ignoreAnchorClick
        >
          <DropdownItem startIcon={<SubtitlesIcon />} endIcon={<KeyboardArrowRight style={{ marginLeft: '70px' }} />}>
            Subtitles
          </DropdownItem>
          <DropdownItem startIcon={<SubtitlesIcon />} endIcon={<KeyboardArrowRight style={{ marginLeft: '70px' }} />}>
            Subtitles
          </DropdownItem>
          <DropdownItem startIcon={<SubtitlesIcon />} endIcon={<KeyboardArrowRight style={{ marginLeft: '70px' }} />}>
            Subtitles
          </DropdownItem>
        </Dropdown> */}
        <IconButton className="player-footer__icon" onClick={openPip}>
          <PictureInPictureIcon />
        </IconButton>
        <IconButton className="player-footer__icon" onClick={toggleFullScreen}>
          {isFullScreen ? <ExitFullScreenIcon /> : <EnterFullScreenIcon />}
        </IconButton>
      </div>
    </div>
  );
};

export function getEndsAt(timeLeftSeconds: number, nowDate: Date = new Date()): string {
  const endsAt = new Date(nowDate.getTime() + timeLeftSeconds * 1000);
  const hours = endsAt.getHours().toString().padStart(2, '0');
  const minutes = endsAt.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
}
