import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { OpeningGate } from './components/OpeningGate';
import { TopNav } from './components/TopNav';
import { HeroSection } from './components/HeroSection';
import { SacredVerseSection } from './components/SacredVerseSection';
import { InvitationCardSection } from './components/InvitationCardSection';
import { CoupleSpotlightSection } from './components/CoupleSpotlightSection';
import { CountdownSection } from './components/CountdownSection';
import { NikahSection } from './components/NikahSection';
import { StoryBannerSection } from './components/StoryBannerSection';
import { ReceptionSection } from './components/ReceptionSection';
import { GallerySection } from './components/GallerySection';
import { WishesSection } from './components/WishesSection';
import { ClosingSection } from './components/ClosingSection';
import { MusicPlayer } from './components/MusicPlayer';

const AUDIO_SRC = '/audio/invitation-song.m4a';
const TARGET_VOLUME = 0.72;
const MAX_PLAY_SECONDS = 35;
const FADE_IN_SECONDS = 0.6;
const FADE_OUT_SECONDS = 1.6;

export function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const progressTimerRef = useRef<number | null>(null);
  const wasPlayingBeforeHideRef = useRef(false);

  const stopTimer = useCallback(() => {
    if (progressTimerRef.current !== null) {
      window.clearInterval(progressTimerRef.current);
      progressTimerRef.current = null;
    }
  }, []);

  const finishPlayback = useCallback(() => {
    const audio = audioRef.current;
    stopTimer();
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
      audio.volume = TARGET_VOLUME;
    }
    setIsPlaying(false);
    setIsFinished(true);
    setProgress(1);
  }, [stopTimer]);

  const startMonitor = useCallback(() => {
    stopTimer();
    progressTimerRef.current = window.setInterval(() => {
      const audio = audioRef.current;
      if (!audio || audio.paused) return;

      const t = audio.currentTime;
      const trackDuration =
        Number.isFinite(audio.duration) && audio.duration > 0
          ? Math.min(MAX_PLAY_SECONDS, audio.duration)
          : MAX_PLAY_SECONDS;

      setProgress(Math.min(1, t / trackDuration));

      // Smooth fade-in and graceful fade-out at the end of the clip
      if (t < FADE_IN_SECONDS) {
        const factor = Math.max(0.08, t / FADE_IN_SECONDS);
        audio.volume = TARGET_VOLUME * factor;
      } else if (t >= trackDuration - FADE_OUT_SECONDS) {
        const remaining = Math.max(0, trackDuration - t);
        audio.volume = TARGET_VOLUME * (remaining / FADE_OUT_SECONDS);
      } else {
        audio.volume = TARGET_VOLUME;
      }

      if (t >= trackDuration) {
        finishPlayback();
      }
    }, 100);
  }, [finishPlayback, stopTimer]);

  const playFromTime = useCallback(
    (startAtSeconds?: number) => {
      const audio = audioRef.current;
      if (!audio) return;

      stopTimer();
      if (typeof startAtSeconds === 'number') {
        audio.currentTime = startAtSeconds;
        const trackDuration =
          Number.isFinite(audio.duration) && audio.duration > 0
            ? Math.min(MAX_PLAY_SECONDS, audio.duration)
            : MAX_PLAY_SECONDS;
        setProgress(Math.min(1, startAtSeconds / trackDuration));
        audio.volume = startAtSeconds < 0.2 ? 0.08 : TARGET_VOLUME;
      }

      setIsFinished(false);

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            startMonitor();
          })
          .catch(() => {
            setIsPlaying(false);
          });
      }
    },
    [startMonitor, stopTimer]
  );

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      stopTimer();
      audio.pause();
      setIsPlaying(false);
    } else if (isFinished) {
      playFromTime(0);
    } else {
      playFromTime(audio.currentTime);
    }
  }, [isFinished, isPlaying, playFromTime, stopTimer]);

  const replayMusic = useCallback(() => {
    playFromTime(0);
  }, [playFromTime]);

  // Pause respectfully when switching tabs / leaving browser on mobile
  useEffect(() => {
    const handleVisibility = () => {
      const audio = audioRef.current;
      if (!audio) return;

      if (document.visibilityState === 'hidden') {
        wasPlayingBeforeHideRef.current = !audio.paused;
        if (!audio.paused) {
          stopTimer();
          audio.pause();
          setIsPlaying(false);
        }
      } else if (
        document.visibilityState === 'visible' &&
        wasPlayingBeforeHideRef.current &&
        isOpened &&
        !isFinished
      ) {
        wasPlayingBeforeHideRef.current = false;
        playFromTime(audio.currentTime);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      stopTimer();
    };
  }, [isFinished, isOpened, playFromTime, stopTimer]);

  // Lock background scroll while the opening invitation gate is visible
  useEffect(() => {
    if (!isOpened) {
      document.body.style.overflow = 'hidden';
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpened]);

  const handleOpenInvitation = () => {
    setIsOpened(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    playFromTime(0);
  };

  const handleReplayInvitation = () => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    stopTimer();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    setIsFinished(false);
    setProgress(0);
    setIsOpened(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF6EE] text-[#1A241D]">
        <audio
          ref={audioRef}
          src={AUDIO_SRC}
          preload="auto"
          onEnded={finishPlayback}
          aria-hidden="true"
        />

        <AnimatePresence mode="wait">
          {!isOpened && <OpeningGate onOpen={handleOpenInvitation} />}
        </AnimatePresence>

        <TopNav visible={isOpened} />

        <main aria-hidden={!isOpened}>
          <HeroSection isReady={isOpened} />
          <SacredVerseSection />
          <InvitationCardSection />
          <CoupleSpotlightSection />
          <CountdownSection />
          <NikahSection />
          <StoryBannerSection />
          <ReceptionSection hideTopArch />
          <GallerySection />
          <WishesSection />
        </main>

        <ClosingSection onReplay={handleReplayInvitation} />

        <MusicPlayer
          visible={isOpened}
          isPlaying={isPlaying}
          isFinished={isFinished}
          progress={progress}
          onToggle={toggleMusic}
          onReplay={replayMusic}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
