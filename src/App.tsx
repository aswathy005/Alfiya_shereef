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
import { ClosingSection } from './components/ClosingSection';
import { MusicPlayer } from './components/MusicPlayer';

const AUDIO_SRC = '/audio/invitation-song.m4a';
const TARGET_VOLUME = 0.72;
const MAX_PLAY_SECONDS = 40;
const FADE_IN_SECONDS = 0.8;
const FADE_OUT_SECONDS = 3.5;

export function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const progressTimerRef = useRef<number | null>(null);
  const elapsedRef = useRef(0);
  const lastTickRef = useRef<number | null>(null);
  const wasPlayingBeforeHideRef = useRef(false);

  const stopTimer = useCallback(() => {
    if (progressTimerRef.current !== null) {
      window.clearInterval(progressTimerRef.current);
      progressTimerRef.current = null;
    }
    lastTickRef.current = null;
  }, []);

  const finishPlayback = useCallback(() => {
    const audio = audioRef.current;
    stopTimer();
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
      audio.volume = TARGET_VOLUME;
    }
    elapsedRef.current = MAX_PLAY_SECONDS;
    setIsPlaying(false);
    setIsFinished(true);
    setProgress(1);
  }, [stopTimer]);

  const startMonitor = useCallback(() => {
    stopTimer();
    lastTickRef.current = performance.now();
    progressTimerRef.current = window.setInterval(() => {
      const audio = audioRef.current;
      if (!audio || audio.paused) return;

      const now = performance.now();
      const prev = lastTickRef.current ?? now;
      lastTickRef.current = now;
      elapsedRef.current = Math.min(
        MAX_PLAY_SECONDS,
        elapsedRef.current + (now - prev) / 1000
      );

      const t = elapsedRef.current;
      setProgress(Math.min(1, t / MAX_PLAY_SECONDS));

      // Smooth fade-in, gentle loop seam softening, and 3.5s fade-out ending at 40s
      let vol = TARGET_VOLUME;
      if (t < FADE_IN_SECONDS) {
        vol = TARGET_VOLUME * Math.max(0.08, t / FADE_IN_SECONDS);
      } else if (t >= MAX_PLAY_SECONDS - FADE_OUT_SECONDS) {
        const remaining = Math.max(0, MAX_PLAY_SECONDS - t);
        vol = TARGET_VOLUME * (remaining / FADE_OUT_SECONDS);
      } else if (
        Number.isFinite(audio.duration) &&
        audio.duration > 1 &&
        audio.currentTime > audio.duration - 0.35
      ) {
        const seamRem = Math.max(0, audio.duration - audio.currentTime);
        vol = TARGET_VOLUME * Math.max(0.45, seamRem / 0.35);
      }
      audio.volume = vol;

      if (t >= MAX_PLAY_SECONDS) {
        finishPlayback();
      }
    }, 100);
  }, [finishPlayback, stopTimer]);

  const playMusic = useCallback(
    (resetToStart: boolean) => {
      const audio = audioRef.current;
      if (!audio) return;

      stopTimer();
      if (resetToStart) {
        audio.currentTime = 0;
        elapsedRef.current = 0;
        setProgress(0);
        audio.volume = 0.08;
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
      playMusic(true);
    } else {
      playMusic(false);
    }
  }, [isFinished, isPlaying, playMusic, stopTimer]);

  const replayMusic = useCallback(() => {
    playMusic(true);
  }, [playMusic]);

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
        playMusic(false);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      stopTimer();
    };
  }, [isFinished, isOpened, playMusic, stopTimer]);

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
    playMusic(true);
  };

  const handleReplayInvitation = () => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    stopTimer();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    elapsedRef.current = 0;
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
          loop
          preload="auto"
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
