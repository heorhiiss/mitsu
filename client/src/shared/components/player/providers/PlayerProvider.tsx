import {
  createContext,
  useContext,
  useState,
  useEffect,
  type FC,
  type ReactNode,
  type RefObject,
  useMemo,
} from 'react';
import * as R from 'remeda';
import { usePlayerSidebar } from './PlayerSidebarProvider';
import { useMedia } from './MediaProvider';

interface VideoContext {
  videoElement: HTMLVideoElement;
  duration: number;
  currentTime: number;
  loaded: number;
  isPaused: boolean;
  isEnded: boolean;
  isMetadataLoaded: boolean;
  playbackRate: number;
  canPlay: boolean;
  volume: number;
  isControlsOpen: boolean;
  isMuted: boolean;
  isFullScreen: boolean;
  subtitlesLang: string | null;
  setSubtitlesLang: (lang: string | null) => void;
  enterFullScreen: () => void;
  exitFullScreen: () => void;
  seekTo: (percent: number) => void;
  setVolume: (percent: number) => void;
  closeControls: () => void;
  openControls: () => void;
  rewindForward: () => void;
  rewindBackward: () => void;
  openPip: () => void;
  unmute: () => void;
  pause: () => void;
  play: () => void;
  mute: () => void;
}

interface Props {
  children: ReactNode;
  videoElementRef: RefObject<HTMLVideoElement | null>;
  containerRef: RefObject<HTMLDivElement | null>;
  onMetadataLoaded: () => void;
}

type VideoData = Omit<VideoContext, 'videoElement'>;

const videoContext = createContext<VideoContext>({} as VideoContext);

const REWIND_TIME = 15;

export const PlayerProvider: FC<Props> = ({ children, videoElementRef, containerRef, onMetadataLoaded }) => {
  const [videoData, setVideoData] = useState<VideoData>({} as VideoData);

  const { currentEpisode, episodes } = useMedia();

  const hasEnglishSubs = episodes
    .find((ep) => ep.number === currentEpisode)
    ?.sources[0].subtitles.some((item) => item.lang === 'eng');

  const { closeSidebar } = usePlayerSidebar();

  const mergeState = (param: Partial<VideoData> | ((prev: Partial<VideoData>) => Partial<VideoData>)) => {
    if (typeof param === 'function') {
      setVideoData((prev) => ({ ...prev, ...param(prev) }));
    } else {
      setVideoData((prev) => ({ ...prev, ...param }));
    }
  };

  const enterFullScreen = () => {
    containerRef.current?.requestFullscreen();
  };

  const exitFullScreen = () => {
    document.exitFullscreen();
  };

  const openPip = () => {
    videoElementRef.current!.requestPictureInPicture();
  };

  const seekTo = (percent: number) => {
    videoElementRef.current!.currentTime = (videoElementRef.current!.duration / 100) * percent;
  };

  const setVolume = (percent: number) => {
    if (percent > 0) unmute();
    if (percent === 0) mute();

    videoElementRef.current!.volume = percent;
  };

  const openControls = () => {
    containerRef.current!.style.cursor = 'auto';
    debouncedCloseControls.cancel();
    mergeState({ isControlsOpen: true });
  };

  const closeControls = () => {
    containerRef.current!.style.cursor = 'none';
    mergeState({ isControlsOpen: false });
  };

  const pause = () => {
    openControls();
    videoElementRef.current!.pause();
  };

  const togglePlay = () => {
    if (videoElementRef.current!.paused) {
      videoElementRef.current!.play();
    } else {
      videoElementRef.current!.pause();
    }
  };

  const play = () => {
    videoElementRef.current!.play();
  };

  const mute = () => {
    videoElementRef.current!.muted = true;
  };

  const unmute = () => {
    videoElementRef.current!.muted = false;
  };

  const rewindForward = () => {
    videoElementRef.current!.currentTime = Math.min(videoData.currentTime + REWIND_TIME, videoData.duration);
  };

  const rewindBackward = () => {
    videoElementRef.current!.currentTime = Math.max(videoData.currentTime - REWIND_TIME, 0);
  };

  const setSubtitlesLang = (lang: string | null) => {
    mergeState({ subtitlesLang: lang });
  };

  const debouncedCloseControls = useMemo(
    () =>
      R.debounce(
        () => {
          closeControls();
          closeSidebar();
        },
        { waitMs: 5000 },
      ),
    [],
  );

  useEffect(() => {
    const handleLoadedMetadata = (e: Event) => {
      const target = e.target as HTMLVideoElement;

      mergeState({
        duration: target.duration,
        currentTime: target.currentTime,
        isEnded: target.ended,
        loaded: 0,
        isPaused: target.paused,
        playbackRate: target.playbackRate,
        isMetadataLoaded: true,
        canPlay: false,
        volume: target.volume,
        isControlsOpen: true,
        isMuted: target.muted,
        isFullScreen: false,
        subtitlesLang: hasEnglishSubs ? 'eng' : null,
      });
      onMetadataLoaded();
    };

    const handleProgress = (e: Event) => {
      const target = e.target as HTMLVideoElement;

      let loadedSeconds = 0;

      for (let i = 0; i < target.buffered.length; i++) {
        loadedSeconds += target.buffered.end(i) - target.buffered.start(i);
      }

      mergeState({
        currentTime: target.currentTime,
        isEnded: target.ended,
        loaded: loadedSeconds,
      });
    };

    const handleCanPlay = () => {
      mergeState({ canPlay: true });
    };

    const handleSeek = (e: Event) => {
      const target = e.target as HTMLVideoElement;

      mergeState({ currentTime: target.currentTime });
    };

    const handleVolumeChange = (e: Event) => {
      const target = e.target as HTMLVideoElement;
      mergeState({ volume: target.volume, isMuted: target.muted });
    };

    const handleFullScreenChange = () => {
      if (!document.fullscreenElement) mergeState({ isFullScreen: false });
      if (document.fullscreenElement === containerRef.current) mergeState({ isFullScreen: true });
    };

    const handlePlay = () => {
      debouncedCloseControls.call();
      mergeState({ isPaused: false });
    };

    const handlePause = () => {
      openControls();
      mergeState({ isPaused: true });
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        rewindForward();
      }

      if (e.key === 'ArrowLeft') {
        rewindBackward();
      }

      if (e.key === ' ' && !e.repeat) {
        togglePlay();
      }

      if (e.key === 'm' && !e.repeat) {
        if (videoData.isMuted) unmute();
        if (!videoData.isMuted) mute();
      }

      if (e.key === 'f' && !e.repeat) {
        if (videoData.isFullScreen) exitFullScreen();
        if (!videoData.isFullScreen) enterFullScreen();
      }
    };

    videoElementRef.current?.addEventListener('seeking', handleSeek);
    videoElementRef.current?.addEventListener('loadedmetadata', handleLoadedMetadata);
    videoElementRef.current?.addEventListener('timeupdate', handleProgress);
    videoElementRef.current?.addEventListener('canplay', handleCanPlay);
    videoElementRef.current?.addEventListener('volumechange', handleVolumeChange);
    videoElementRef.current?.addEventListener('pause', handlePause);
    videoElementRef.current?.addEventListener('play', handlePlay);

    document.addEventListener('keydown', handleKeyDown);

    document.addEventListener('fullscreenchange', handleFullScreenChange);

    return () => {
      videoElementRef.current?.removeEventListener('seeking', handleSeek);
      videoElementRef.current?.removeEventListener('loadedmetadata', handleLoadedMetadata);
      videoElementRef.current?.removeEventListener('timeupdate', handleProgress);
      videoElementRef.current?.removeEventListener('canplay', handleCanPlay);
      videoElementRef.current?.removeEventListener('volumechange', handleVolumeChange);
      videoElementRef.current?.removeEventListener('pause', handlePause);
      videoElementRef.current?.removeEventListener('play', handlePlay);

      document.removeEventListener('keydown', handleKeyDown);

      document.removeEventListener('fullscreenchange', handleFullScreenChange);
    };
  }, [videoData]);

  useEffect(() => {
    const handleMouseMove = () => {
      if (!videoData.isControlsOpen) openControls();
      if (!videoData.isPaused) debouncedCloseControls.call();
      if (videoData.isPaused) debouncedCloseControls.cancel();
    };

    containerRef.current?.addEventListener('mousemove', handleMouseMove);

    return () => {
      containerRef.current?.addEventListener('mousemove', handleMouseMove);
    };
  }, [videoData.isPaused, videoData.isControlsOpen]);

  const value = {
    ...videoData,
    videoElement: videoElementRef.current!,
    setSubtitlesLang,
    enterFullScreen,
    exitFullScreen,
    rewindBackward,
    rewindForward,
    closeControls,
    openControls,
    setVolume,
    openPip,
    seekTo,
    unmute,
    pause,
    play,
    mute,
  };

  return <videoContext.Provider value={value}>{children}</videoContext.Provider>;
};

export const usePlayer = () => {
  const data = useContext(videoContext);

  if (!data) {
    throw new Error('usePlayer can be used only inside of PlayerProvider');
  }

  return data;
};
